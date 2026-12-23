import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('WishCloud API', () => {
    it('viser mindst tre ønsker', async () => {
        const res = await request(app).get('/api/wishes');
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(3);

    });
});