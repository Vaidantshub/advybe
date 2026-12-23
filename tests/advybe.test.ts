import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContactForm } from '../src/utils/contactValidation.ts';
import {
  CONCEPT_PROJECTS,
  PROCESS_STEPS,
  SERVICES,
  WHY_ADVYBE,
} from '../src/data/advybeData.ts';

test('validateContactForm rejects missing required fields and invalid email/phone', () => {
  const errors = validateContactForm({
    fullName: '',
    businessName: '',
    email: 'invalid-email',
    phone: 'abc',
    service: '',
    budget: '',
    description: 'short',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.businessName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.budget);
  assert.ok(errors.description);
});

test('validateContactForm accepts valid inquiry with optional phone omitted', () => {
  const errors = validateContactForm({
    fullName: 'Jordan Lee',
    businessName: 'Northstar Labs',
    email: 'jordan@northstar.co',
    phone: '',
    service: 'Website Development',
    budget: '$12,000 – $25,000',
    description: 'Looking to redesign our flagship marketing website for Q3 launch.',
  });
  assert.deepEqual(errors, {});
});

test('agency content matches required counts and honest concept labeling', () => {
  assert.equal(SERVICES.length, 6);
  assert.equal(WHY_ADVYBE.length, 4);
  assert.equal(PROCESS_STEPS.length, 4);
  assert.ok(CONCEPT_PROJECTS.every((p) => p.conceptLabel.includes('CONCEPT STUDY')));
});
