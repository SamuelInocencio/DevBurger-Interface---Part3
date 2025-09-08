import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(
  'Insira aqui sua chave publicável do Stripe',
);

export default stripePromise;
