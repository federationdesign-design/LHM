// Booking mode switch.
//
// DIRECT_BOOKING = true  : booking buttons send clients straight to the
//                          SimplyBook.me booking site in the same tab.
// DIRECT_BOOKING = false : the SimplyBook.me widget is embedded in an iframe
//                          on each page (the original behaviour).
//
// Introduced Dec 2026 to rule out the iframe and custom widget styling as the
// cause of failed payments (bookings cancelled as "Payment timed out").
// To roll back, set DIRECT_BOOKING to false and redeploy.
//
// The gift voucher widget and the reviews widget are not affected.
export const DIRECT_BOOKING = true;

export const SBM_BOOKING_URL = 'https://lucyhallmassage.simplybook.it/v2/book/';
