// test users
export const users = {
  standard:  { username: 'standard_user',   password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem:   { username: 'problem_user',    password: 'secret_sauce' },
  error:     { username: 'error_user',      password: 'secret_sauce' },
};

// product details for the two products we will use in our tests
export const products = {
  backpack:  { name: 'Sauce Labs Backpack',   price: '$29.99' },
  bikeLight: { name: 'Sauce Labs Bike Light', price: '$9.99' },
};

// check out details for a customer
export const customer = { firstName: 'Ji', lastName: 'Choi', postalCode: '02150' };

// checkout form rules for TC-CHK-01
export const checkoutRules = [
  { id: 'R1', description: 'first name missing',  firstName: '',   lastName: 'Choi', postalCode: '02150', error: 'Error: First Name is required' },
  { id: 'R2', description: 'last name missing',   firstName: 'Ji', lastName: '',     postalCode: '02150', error: 'Error: Last Name is required' },
  { id: 'R3', description: 'postal code missing', firstName: 'Ji', lastName: 'Choi', postalCode: '',      error: 'Error: Postal Code is required' },
  { id: 'R4', description: 'all fields filled',   firstName: 'Ji', lastName: 'Choi', postalCode: '02150', error: null },
];

// expected totals
export const expectedTotals = {
  backpackOnly:         { itemTotal: '$29.99', tax: '$2.40', total: '$32.39' },
  backpackAndBikeLight: { itemTotal: '$39.98', tax: '$3.20', total: '$43.18' },
};

