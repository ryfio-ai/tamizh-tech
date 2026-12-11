import { test, expect, Page } from '@playwright/test';

const IS_LIVE_ERP = process.env.LIVE_ERP_TEST === '1';

async function setupMockErpRoutes(page: Page) {
  const capturedSubmissions: any[] = [];
  let uploadCount = 0;

  if (IS_LIVE_ERP) {
    // Forward browser requests directly to the local ERP server (bypassing browser CSP connect-src http:// restriction)
    await page.route('**/api/public/v1/**', async (route) => {
      const req = route.request();
      const targetUrl = req.url().replace(/^https?:\/\/[^/]+/, 'http://127.0.0.1:3001');
      if (req.method() === 'OPTIONS') {
        return route.fulfill({
          status: 204,
          headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'POST, OPTIONS',
            'access-control-allow-headers': '*',
          },
        });
      }
      const headers: Record<string, string> = {};
      for (const [k, v] of Object.entries(req.headers())) {
        if (!['host', 'origin', 'referer', 'content-length'].includes(k.toLowerCase())) {
          headers[k] = v;
        }
      }
      if (req.url().includes('/uploads')) uploadCount++;
      if (req.url().includes('/submissions') && req.postData()) {
        try {
          capturedSubmissions.push(JSON.parse(req.postData()!));
        } catch {}
      }
      const res = await fetch(targetUrl, {
        method: req.method(),
        headers,
        body: req.postDataBuffer() ?? undefined,
      });
      const bodyBuffer = Buffer.from(await res.arrayBuffer());
      return route.fulfill({
        status: res.status,
        contentType: res.headers.get('content-type') || 'application/json',
        headers: {
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': '*',
        },
        body: bodyBuffer,
      });
    });

    return {
      capturedSubmissions,
      getUploadCount: () => uploadCount,
    };
  }

  await page.route('**/api/public/v1/uploads', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') {
      return route.fulfill({
        status: 204,
        headers: {
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': '*',
        },
      });
    }
    uploadCount++;
    return route.fulfill({
      status: 201,
      contentType: 'application/json',
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': '*',
      },
      body: JSON.stringify({
        success: true,
        attachment: {
          storageKey: `resume_test_${uploadCount}.pdf`,
          fileName: 'TEST-resume.pdf',
          mimeType: 'application/pdf',
          size: 1024,
          checksum: 'abc123',
          createdAt: new Date().toISOString(),
        },
        message: 'File uploaded securely.',
      }),
    });
  });

  await page.route('**/api/public/v1/submissions', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') {
      return route.fulfill({
        status: 204,
        headers: {
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': '*',
        },
      });
    }
    const body = JSON.parse(req.postData() || '{}');
    capturedSubmissions.push(body);
    const prefix = body.type === 'CAREER' ? 'TTRC-CAR-2026' : 'TTRC-CLUB-2026';
    // Small delay to exercise double-click lock in browser
    await new Promise((r) => setTimeout(r, 150));
    return route.fulfill({
      status: 201,
      contentType: 'application/json',
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': '*',
      },
      body: JSON.stringify({
        success: true,
        submissionNo: `${prefix}-900${capturedSubmissions.length}`,
        message: 'Your request has been received successfully.',
      }),
    });
  });

  return {
    capturedSubmissions,
    getUploadCount: () => uploadCount,
  };
}

async function fillBaseCareerForm(page: Page, name: string, dob: string) {
  await page.locator('input[placeholder="e.g. Anand Kumar"]').fill(name);
  await page.locator('input[placeholder="9876543210 (10 digits)"]').fill('9876543210');
  await page.locator('input[name="email"]').fill('test.career@example.com');
  await page.locator('input[name="dob"]').fill(dob);
  await page.locator('input[placeholder="e.g. PSG College of Technology"]').fill('PSG College of Technology');
  await page.locator('input[placeholder*="Robotics"]').fill('ECE');
  await page.locator('input[placeholder*="2024"]').fill('2026');
}

test.describe('Careers, Robotics Club & Privacy Compliance', () => {
  test('1. Careers: college student with PDF resume upload & double-click sends once', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/careers');

    await fillBaseCareerForm(page, 'TEST-Career PDF Student', '2004-04-12');

    // Upload valid PDF
    const fileInput = page.locator('#resume-file-input');
    await fileInput.setInputFiles({
      name: 'TEST-college-resume.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF'),
    });

    await expect(page.locator('text=TEST-college-resume.pdf').or(page.locator('text=TEST-resume.pdf'))).toBeVisible({
      timeout: 15000,
    });

    // Verify privacy link opens in new tab
    const privacyLink = page.locator('#career-consent-required').locator('..').locator('a[href="/privacy"]').first();
    await expect(privacyLink).toHaveAttribute('target', '_blank');

    // Tick required consent + optional marketing
    await page.locator('#career-consent-required').check();
    await page.locator('#career-marketing-optin').check();

    // Double click submit rapidly -> must only submit once
    const submitBtn = page.locator('button:has-text("Submit Career Application")');
    await submitBtn.dblclick();

    await expect(page.locator('text=Application Successfully Received!')).toBeVisible({ timeout: 20000 });
    await expect(page.locator('text=TTRC-CAR-')).toBeVisible();

    if (!IS_LIVE_ERP) {
      expect(erp.getUploadCount()).toBe(1);
      expect(erp.capturedSubmissions.length).toBe(1);
      const sent = erp.capturedSubmissions[0];
      expect(sent.type).toBe('CAREER');
      expect(sent.payload.name).toBe('TEST-Career PDF Student');
      expect(sent.payload.mobile).toBe('+91 9876543210');
      expect(sent.payload.position).toContain('Intern');
      expect(sent.payload.attachmentMetadata.storageKey).toBeTruthy();
      expect(sent.payload.dob).toBe('2004-04-12');
      expect(sent.payload.isMinor).toBe(false);
      expect(sent.payload.consent.accepted).toBe(true);
      expect(sent.payload.consent.version).toBe('2026-12-v1');
      expect(sent.payload.consent.marketingOptIn).toBe(true);
      expect(sent.payload.consent.language).toBe('en+ta');
      expect(sent.payload.coverMessage).toContain('Consent: 2026-12-v1');
    }
  });

  test('2. Careers: resume via link only + rejects chrome-extension://, file://, LinkedIn feed', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/careers');

    await fillBaseCareerForm(page, 'TEST-Career Link Only', '2003-09-21');
    await page.locator('#career-consent-required').check();

    const linkInput = page.locator('input[name="resumeLink"]');
    const submitBtn = page.locator('button:has-text("Submit Career Application")');

    // chrome-extension:// rejected
    await linkInput.fill('chrome-extension://abcdef/resume.pdf');
    await expect(page.locator('text=chrome-extension://')).toBeVisible();

    // file:// rejected
    await linkInput.fill('file:///C:/Users/test/resume.pdf');
    await expect(page.locator('text=file://')).toBeVisible();

    // LinkedIn feed rejected
    await linkInput.fill('https://www.linkedin.com/feed/update/urn:li:activity:12345/');
    await expect(page.locator('text=LinkedIn feed or post URLs')).toBeVisible();

    // Valid https:// link accepted without file upload
    await linkInput.fill('https://drive.google.com/file/d/1234567890/view');
    await submitBtn.click();

    await expect(page.locator('text=Application Successfully Received!')).toBeVisible({ timeout: 20000 });
    if (!IS_LIVE_ERP) {
      expect(erp.capturedSubmissions.length).toBe(1);
      const sent = erp.capturedSubmissions[0];
      expect(sent.payload.attachmentMetadata).toBeUndefined();
      expect(sent.payload.resumeLink).toBe('https://drive.google.com/file/d/1234567890/view');
      expect(sent.payload.coverMessage).toContain('Resume link: https://drive.google.com/file/d/1234567890/view');
    }
  });

  test('3. Careers: oversized (>5MB) and wrong file type rejected; missing consent blocked', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/careers');

    const fileInput = page.locator('#resume-file-input');

    // Wrong file type (.txt)
    await fileInput.setInputFiles({
      name: 'resume.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('text=Invalid file type')).toBeVisible();

    // Oversized PDF (>5MB)
    await fileInput.setInputFiles({
      name: 'huge-resume.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.alloc(5 * 1024 * 1024 + 1024, 0x25),
    });
    await expect(page.locator('text=exceeds the 5MB limit')).toBeVisible();
    expect(erp.getUploadCount()).toBe(0);

    // Missing consent blocks submission
    await fillBaseCareerForm(page, 'TEST-No Consent', '2003-01-01');
    await page.locator('input[name="resumeLink"]').fill('https://drive.google.com/file/d/test/view');
    await page.locator('button:has-text("Submit Career Application")').click();
    await expect(page.locator('text=accept the Privacy Policy consent checkbox')).toBeVisible();
    expect(erp.capturedSubmissions.length).toBe(0);
  });

  test('4. Club Join: school student (minor) requires guardian details & consent', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/robotics-club/join');

    await page.locator('input[name="name"]').fill('TEST-Club Minor Student');
    await page.locator('input[name="mobile"]').fill('9876501111');
    await page.locator('input[name="email"]').fill('test.minor@example.com');
    await page.locator('input[name="dob"]').fill('2012-05-10');
    await page.locator('select[name="status"]').selectOption('school');

    await page.locator('input[name="standard"]').fill('8th Standard');
    await page.locator('input[name="schoolName"]').fill('KV School Coimbatore');
    await page.locator('input[name="schoolLocation"]').fill('Coimbatore');
    await page.locator('textarea[name="address"]').fill('45 Avinashi Road, Coimbatore 641014');
    await page.locator('textarea[name="purpose"]').fill('Learn robotics and Arduino');

    // Guardian section & note visible
    await expect(page.locator('text=We will contact the parent/guardian to confirm membership.')).toBeVisible();

    // Missing consent blocked
    await page.locator('input[name="guardianName"]').fill('Suresh K');
    await page.locator('input[name="guardianRelation"]').fill('Father');
    await page.locator('input[name="guardianMobile"]').fill('9876502222');
    await page.locator('input[name="guardianEmail"]').fill('suresh.parent@example.com');
    await page.locator('#club-consent-required').check();

    // Try submit without guardian consent -> blocked
    await page.locator('button:has-text("Submit Application")').click();
    await expect(page.locator('text=Parent / guardian consent is required')).toBeVisible();

    // Now check guardian consent and uncheck privacy consent to test privacy consent block
    await page.locator('#guardian-consent').check();
    await page.locator('#club-consent-required').uncheck();
    await page.locator('button:has-text("Submit Application")').click();
    await expect(page.locator('text=accept the Privacy Policy consent checkbox')).toBeVisible();

    // Check privacy consent and submit
    await page.locator('#club-consent-required').check();
    await page.locator('button:has-text("Submit Application")').click();

    await expect(page.locator('text=Application Submitted!')).toBeVisible({ timeout: 20000 });
    await expect(page.locator('text=TTRC-CLUB-')).toBeVisible();

    if (!IS_LIVE_ERP) {
      expect(erp.capturedSubmissions.length).toBe(1);
      const sent = erp.capturedSubmissions[0];
      expect(sent.type).toBe('CLUB_REGISTRATION');
      expect(sent.payload.isMinor).toBe(true);
      expect(sent.payload.dob).toBe('2012-05-10');
      expect(sent.payload.institution).toBe('KV School Coimbatore');
      expect(sent.payload.guardian.name).toBe('Suresh K');
      expect(sent.payload.guardian.relation).toBe('Father');
      expect(sent.payload.guardian.consentAccepted).toBe(true);
      expect(sent.payload.consent.version).toBe('2026-12-v1');
      expect(sent.payload.consent.language).toBe('en+ta');
    }
  });

  test('5. Club Join: working professional & double-click submit creates one record only', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/robotics-club/join');

    await page.locator('input[name="name"]').fill('TEST-Club Working Pro');
    await page.locator('input[name="mobile"]').fill('9876503333');
    await page.locator('input[name="email"]').fill('test.pro@example.com');
    await page.locator('input[name="dob"]').fill('1995-03-10');
    await page.locator('select[name="status"]').selectOption('professional');

    await page.locator('input[name="organizationName"]').fill('LMW Robotics Division');
    await page.locator('input[name="role"]').fill('Embedded Engineer');
    await page.locator('textarea[name="address"]').fill('88 Peelamedu, Coimbatore 641004');
    await page.locator('textarea[name="purpose"]').fill('Mentor teams and build autonomous rovers');

    // Guardian section must NOT be visible for adult professional
    await expect(page.locator('#guardian-consent')).toHaveCount(0);

    await page.locator('#club-consent-required').check();
    await page.locator('button:has-text("Submit Application")').dblclick();

    await expect(page.locator('text=Application Submitted!')).toBeVisible({ timeout: 20000 });
    if (!IS_LIVE_ERP) {
      expect(erp.capturedSubmissions.length).toBe(1);
      const sent = erp.capturedSubmissions[0];
      expect(sent.payload.isMinor).toBe(false);
      expect(sent.payload.institution).toBe('LMW Robotics Division');
      expect(sent.payload.department).toBe('Embedded Engineer');
      expect(sent.payload.guardian).toBeUndefined();
    }
  });

  test('6. Privacy page, Tamil text rendering & mobile layout check', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    // Check /privacy
    await page.goto('/privacy');
    await expect(page.locator('text=Policy Version: 2026-12-v1')).toBeVisible();
    await expect(page.locator('text=Last Updated: December 11, 2026')).toBeVisible();
    await expect(page.locator('main a[href="mailto:info@tamizhtech.in"]')).toBeVisible();
    const privacyOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(privacyOverflow).toBe(false);

    // Check /careers mobile + Tamil rendering
    await page.goto('/careers');
    const careerTa = page.locator('[lang="ta"]').first();
    await expect(careerTa).toBeVisible();
    const careerFont = await careerTa.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(careerFont.length).toBeGreaterThan(0);
    const careerOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(careerOverflow).toBe(false);

    // Check /robotics-club/join mobile + Tamil rendering
    await page.goto('/robotics-club/join');
    const clubTa = page.locator('[lang="ta"]').first();
    await expect(clubTa).toBeVisible();
    const clubBox = await clubTa.boundingBox();
    expect(clubBox && clubBox.height > 10 && clubBox.width > 100).toBe(true);
    const clubOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(clubOverflow).toBe(false);
  });

  test('7. Club Join: "other" status requires Organization/Institution; Careers: under-18 shows guardian section', async ({ page }) => {
    const erp = await setupMockErpRoutes(page);
    await page.goto('/robotics-club/join');

    await page.locator('input[name="name"]').fill('TEST-Club Other Status');
    await page.locator('input[name="mobile"]').fill('9876504444');
    await page.locator('input[name="email"]').fill('test.other@example.com');
    await page.locator('input[name="dob"]').fill('1998-01-20');
    await page.locator('select[name="status"]').selectOption('other');

    const orgInput = page.locator('input[name="organizationName"]');
    await expect(orgInput).toBeVisible();
    await expect(orgInput).toHaveAttribute('required', '');
    await orgInput.fill('Coimbatore Makerspace');
    await page.locator('textarea[name="address"]').fill('RS Puram, Coimbatore');
    await page.locator('textarea[name="purpose"]').fill('Autonomous systems research');
    await page.locator('#club-consent-required').check();

    await page.locator('button:has-text("Submit Application")').click();
    await expect(page.locator('text=Application Submitted!')).toBeVisible({ timeout: 20000 });

    if (!IS_LIVE_ERP) {
      expect(erp.capturedSubmissions[0].payload.institution).toBe('Coimbatore Makerspace');
    }

    // Careers under-18 check
    await page.goto('/careers');
    await page.locator('input[name="dob"]').fill('2010-06-01');
    await expect(page.locator('text=We will contact the parent/guardian to confirm this application.')).toBeVisible();
    await expect(page.locator('#guardian-consent')).toBeVisible();
  });
});
