import { SBM_BOOKING_URL } from '@/app/data/booking';

// Shown in place of the embedded SimplyBook.me widget when DIRECT_BOOKING is on.
// Opens the SimplyBook.me booking site in the same tab.
export default function DirectBookingButton() {
  return (
    <div style={{ textAlign: 'center', padding: '56px 20px 40px' }}>
      <h2 style={{ fontSize: '1.6rem', fontWeight: 600, color: '#ffffff', marginBottom: 14, lineHeight: 1.3 }}>
        Book your appointment
      </h2>
      <p style={{ fontSize: '1rem', fontWeight: 300, color: '#ffffff', lineHeight: 1.6, maxWidth: 560, margin: '0 auto 28px' }}>
        Choose your treatment, location, therapist and time on our secure booking page.
      </p>
      <a
        href={SBM_BOOKING_URL}
        style={{
          display: 'inline-block',
          background: '#ffffff',
          color: '#000000',
          fontSize: '0.95rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          textDecoration: 'none',
          padding: '16px 40px',
          borderRadius: 999,
        }}
      >
        Book now
      </a>
    </div>
  );
}
