import { test, expect } from '@playwright/test';
import crypto from 'crypto';
import http from 'http';

test.describe('TamizhTech Website → ERP Public API Contract Integration', () => {

  test('1. Newsletter subscription sends CONTACT payload with newsletter intent', async ({ page }) => {
    let capturedPayload: any = null;

    // Mock website same-origin proxy & notification endpoints (never hits external/prod ERP)
    await page.route('**/api/lead-notification', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, mocked: true }) });
    });
    await page.route('**/api/public-submit', async (route) => {
      const request = route.request();
      capturedPayload = JSON.parse(request.postData() || '{}');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          submissionNo: 'CNT-2026-TEST01',
          message: 'Your request has been received successfully.',
        }),
      });
    });

    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
    page.on('requestfailed', req => console.log('REQ FAILED:', req.url(), req.failure()?.errorText));

    // NewsletterSubscribe is rendered on the Blog page
    await page.goto('/blog');

    const newsletterInput = page.locator('input[placeholder*="Enter your email for robotics updates"]').first();
    await expect(newsletterInput).toBeVisible();
    await newsletterInput.fill('newsletter.subscriber@example.com');

    const submitBtn = page.locator('button:has-text("Subscribe")').first();
    await submitBtn.click();

    // Verify success banner displays submission confirmation reference
    await expect(page.locator('text=Subscribed successfully!')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=CNT-2026-TEST01')).toBeVisible();

    // Assert exact ERP contract envelope & payload
    expect(capturedPayload).not.toBeNull();
    expect(capturedPayload.type).toBe('CONTACT');
    expect(capturedPayload.source).toBe('WEBSITE');
    expect(capturedPayload.idempotencyKey).toBeTruthy();
    expect(capturedPayload.payload.email).toBe('newsletter.subscriber@example.com');
    expect(capturedPayload.payload.subject).toBe('Newsletter Subscription');
    expect(capturedPayload.payload.message).toBe('Website newsletter subscription request');
  });

  test('2. Product Quote Modal sends RFQ payload with idempotency key', async ({ page }) => {
    test.setTimeout(90000);
    let capturedPayload: any = null;

    await page.route('**/api/lead-notification', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, mocked: true }) });
    });
    await page.route('**/api/public-submit', async (route) => {
      const request = route.request();
      capturedPayload = JSON.parse(request.postData() || '{}');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          submissionNo: 'RFQ-2026-TEST02',
          message: 'Your quotation request has been received.',
        }),
      });
    });

    await page.goto('/contact');

    let quoteBtn = page.locator('button:has-text("Get a Quote"):visible').first();
    if (!(await quoteBtn.isVisible().catch(() => false))) {
      const menuBtn = page.getByRole('button', { name: 'Open menu' }).first();
      if (await menuBtn.isVisible().catch(() => false)) {
        await menuBtn.click();
      }
      quoteBtn = page.locator('button:has-text("Get a Quote"):visible').first();
    }
    await expect(quoteBtn).toBeVisible();
    await quoteBtn.click();

    // Fill the modal form (scope to the modal container so mobile drawer vs desktop header DOM order never collides with /contact)
    const modal = page
      .locator('div')
      .filter({ has: page.locator('input[placeholder="e.g. Anand R"]') })
      .filter({ has: page.locator('button:has-text("Submit Quote Request")') })
      .last();
    const nameInput = modal.locator('input[placeholder="e.g. Anand R"]').first();
    await expect(nameInput).toBeVisible();
    await nameInput.fill('Dr. K. Raman');
    await modal.locator('input[placeholder="name@email.com"]').first().fill('raman@college.edu');
    await modal.locator('input[placeholder="9876543210"]').first().fill('9876543210');

    const submitRequestBtn = modal.locator('button:has-text("Submit Quote Request")').first();
    await submitRequestBtn.click();

    // Wait for intercepted ERP request
    await expect.poll(() => capturedPayload, { timeout: 10000 }).not.toBeNull();
    expect(capturedPayload.type).toBe('RFQ');
    expect(capturedPayload.source).toBe('WEBSITE');
    expect(capturedPayload.idempotencyKey).toBeTruthy();
    expect(capturedPayload.payload.name).toBe('Dr. K. Raman');
  });

  test('3. Robotics Club Join sends CLUB_REGISTRATION payload', async ({ page }) => {
    let capturedPayload: any = null;

    await page.route('**/api/lead-notification', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, mocked: true }) });
    });
    await page.route('**/api/public-submit', async (route) => {
      const request = route.request();
      capturedPayload = JSON.parse(request.postData() || '{}');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          submissionNo: 'CLB-2026-TEST03',
          message: 'Membership application submitted successfully.',
        }),
      });
    });

    await page.goto('/robotics-club/join');

    await page.locator('input[name="name"]').fill('Praveen Kumar');
    await page.locator('input[name="mobile"]').fill('9123456780');
    await page.locator('input[name="email"]').fill('praveen@example.com');
    await page.locator('input[name="dob"]').fill('2004-06-15');
    await page.locator('select[name="status"]').selectOption('college');
    await page.locator('input[name="collegeName"]').fill('PSG College of Technology');
    await page.locator('input[name="department"]').fill('Robotics and Automation');
    await page.locator('input[name="yearOfStudy"]').fill('3rd Year');
    await page.locator('input[name="collegeLocation"]').fill('Coimbatore');
    await page.locator('textarea[name="address"]').fill('123 Cross Cut Road, Gandhipuram, Coimbatore 641012');
    await page.locator('textarea[name="purpose"]').fill('Interested in tournament combat robotics and IoT.');
    await page.locator('#club-consent-required').check();

    const submitBtn = page.locator('button:has-text("Submit Application")');
    await submitBtn.click();

    // Wait for success confirmation
    await expect(page.locator('text=CLB-2026-TEST03')).toBeVisible({ timeout: 15000 });

    expect(capturedPayload).not.toBeNull();
    expect(capturedPayload.type).toBe('CLUB_REGISTRATION');
    expect(capturedPayload.source).toBe('WEBSITE');
    expect(capturedPayload.payload.name).toBe('Praveen Kumar');
    expect(capturedPayload.payload.institution).toBe('PSG College of Technology');
    expect(capturedPayload.payload.dob).toBe('2004-06-15');
    expect(capturedPayload.payload.isMinor).toBe(false);
    expect(capturedPayload.payload.consent.accepted).toBe(true);
    expect(capturedPayload.payload.consent.version).toBe('2026-12-v1');
    expect(capturedPayload.payload.consent.language).toBe('en+ta');
  });

  test('4. Proxy routes enforce honeypot, size, file type, and rate limits before forwarding', async ({ request }, testInfo) => {
    const suffix = testInfo.project.name === 'chromium' ? 10 : testInfo.project.name === 'webkit' ? 20 : 30;
    const testIp = `198.51.100.${suffix}`;

    // Non-JSON content type -> 415
    const badCt = await request.post('/api/public-submit', {
      headers: { 'content-type': 'text/plain', 'x-forwarded-for': testIp },
      data: 'hello',
    });
    expect(badCt.status()).toBe(415);

    // Triggered honeypot -> 400
    const hpRes = await request.post('/api/public-submit', {
      headers: { 'x-forwarded-for': testIp },
      data: { type: 'CONTACT', idempotencyKey: 'hp-check-1234', payload: { name: 'Bot', hp: 'http://spam.test' } },
    });
    expect(hpRes.status()).toBe(400);

    // Oversized > 1MB JSON body -> 413
    const bigRes = await request.post('/api/public-submit', {
      headers: { 'x-forwarded-for': testIp },
      data: { type: 'CONTACT', idempotencyKey: 'big-check-1234', payload: { pad: 'A'.repeat(1024 * 1024 + 256) } },
    });
    expect(bigRes.status()).toBe(413);

    // Upload rejects .exe -> 400
    const badFile = await request.post('/api/public-upload', {
      headers: { 'x-forwarded-for': testIp },
      multipart: {
        file: { name: 'bad.exe', mimeType: 'application/x-msdownload', buffer: Buffer.from('MZ') },
      },
    });
    expect(badFile.status()).toBe(400);

    // Upload rejects > 5MB PDF -> 400
    const bigFile = await request.post('/api/public-upload', {
      headers: { 'x-forwarded-for': testIp },
      multipart: {
        file: { name: 'huge.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(5 * 1024 * 1024 + 1024, 65) },
      },
    });
    expect(bigFile.status()).toBe(400);

    // Rate limit enforcement (>10 req/min on distinct synthetic IP) -> 429
    const rlIp = `198.51.100.${suffix + 100}`;
    let blocked429 = 0;
    for (let i = 0; i < 12; i++) {
      const r = await request.post('/api/public-submit', {
        headers: { 'x-forwarded-for': rlIp },
        data: { type: 'CONTACT', idempotencyKey: `rl-check-${i}`, payload: { hp: 'spam' } },
      });
      if (r.status() === 429) blocked429++;
    }
    expect(blocked429).toBeGreaterThanOrEqual(1);
  });

  test('5. Proxy routes sign client-IP headers with PUBLIC_PROXY_SECRET when configured', async ({ request }) => {
    const secret = (process.env.PUBLIC_PROXY_SECRET || '').trim();
    test.skip(!secret, 'PUBLIC_PROXY_SECRET must be set to verify HMAC signed header forwarding');

    const captured: Array<{ url: string; headers: http.IncomingHttpHeaders }> = [];
    const mockUpstream = http.createServer((req, res) => {
      captured.push({ url: req.url || '', headers: req.headers });
      req.resume();
      req.on('end', () => {
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            success: true,
            submissionNo: 'TTRC-CON-2026-MOCK',
            attachment: { key: 'mock/resume.pdf', size: 12 },
          })
        );
      });
    });

    const bound = await new Promise<boolean>((resolve) => {
      mockUpstream.once('error', () => resolve(false));
      mockUpstream.listen(3100, '127.0.0.1', () => resolve(true));
    });
    test.skip(!bound, 'Port 3100 already in use; skipping ephemeral mock upstream check');

    try {
      const visitorIp = '203.0.113.42';

      const submitRes = await request.post('/api/public-submit', {
        headers: { 'x-vercel-forwarded-for': `${visitorIp}, 10.0.0.1` },
        data: {
          type: 'CONTACT',
          idempotencyKey: 'proxy-sig-check-0001',
          payload: { name: 'Proxy Sig Check', email: 'proxysig@example.com', message: 'Check HMAC' },
        },
      });
      expect(submitRes.status()).toBe(201);

      const uploadRes = await request.post('/api/public-upload', {
        headers: { 'x-vercel-forwarded-for': `${visitorIp}, 10.0.0.1` },
        multipart: {
          file: {
            name: 'cv.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from('%PDF-1.4\n%EOF\n'),
          },
        },
      });
      expect(uploadRes.status()).toBe(201);

      expect(captured).toHaveLength(2);
      for (const reqItem of captured) {
        const ipHeader = String(reqItem.headers['x-tt-client-ip'] || '');
        const tsHeader = String(reqItem.headers['x-tt-proxy-ts'] || '');
        const sigHeader = String(reqItem.headers['x-tt-proxy-sig'] || '');
        expect(ipHeader).toBe(visitorIp);
        expect(Number.isFinite(Number(tsHeader))).toBe(true);
        const expectedSig = crypto
          .createHmac('sha256', secret)
          .update(`${tsHeader}:${ipHeader}`)
          .digest('hex');
        expect(sigHeader).toBe(expectedSig);
      }
    } finally {
      await new Promise<void>((resolve) => mockUpstream.close(() => resolve()));
    }
  });

});
