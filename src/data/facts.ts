// Single source of truth. Mirrors brief/payment_facts.json (verified against source_poster.webp).
import facts from '../../brief/payment_facts.json';
export const F = {
  title: facts.title,
  amount: facts.amount_display,
  account: facts.account_number_display,
  recipient: facts.recipient_label,
  bank: 'BSI',
  txNote: facts.transaction_note,
  confirmUrl: facts.confirmation_url,
  proofUrl: facts.proof_check_url,
  contactLabel: facts.contact_label,
  contact: facts.contact_display,
  footer: facts.poster_footer,
};
export const C = {
  teal: '#009AA6', dark: '#095D66', pale: '#E0F3F2', ivory: '#F8F5EC',
  ink: '#172729', gold: '#D9B36C',
};
