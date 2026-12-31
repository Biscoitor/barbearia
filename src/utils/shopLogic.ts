import type {
  BarberService,
  CartItem,
  CartSummary,
  CatalogFilter,
  ContactFormInput,
  ContactValidationErrors,
  GroomingProduct,
} from '../types/barbershop';

export type {
  CartItem,
  CartSummary,
  ContactFormInput,
  ContactValidationErrors,
};

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function addToCart(items: CartItem[], productId: string): CartItem[] {
  const existing = items.find((item) => item.productId === productId);
  if (existing) {
    return items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [...items, { productId, quantity: 1 }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function calculateCartSummary(
  items: CartItem[],
  products: GroomingProduct[]
): CartSummary {
  const productMap = new Map(products.map((product) => [product.id, product]));
  let totalItems = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || item.quantity <= 0) {
      continue;
    }
    totalItems += item.quantity;
    subtotal += product.price * item.quantity;
  }

  return { totalItems, subtotal };
}

export function hasValidationErrors(
  errors: ContactValidationErrors
): boolean {
  return Object.values(errors).some((msg) => Boolean(msg));
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Informe seu nome.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Informe um e-mail válido.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  return errors;
}

export function filterCatalog(
  services: BarberService[],
  products: GroomingProduct[],
  query: string,
  filter: CatalogFilter
): { services: BarberService[]; products: GroomingProduct[] } {
  const normalizedQuery = query.trim().toLowerCase();

  const matchesQuery = (text: string) =>
    !normalizedQuery || text.toLowerCase().includes(normalizedQuery);

  const filteredServices =
    filter === 'produtos'
      ? []
      : services.filter((service) => {
          const matchesCategory = filter === 'todos' || service.category === filter;
          const matchesText =
            matchesQuery(service.name) || matchesQuery(service.description);
          return matchesCategory && matchesText;
        });

  const filteredProducts =
    filter === 'todos' || filter === 'produtos'
      ? products.filter(
          (product) =>
            matchesQuery(product.name) || matchesQuery(product.description)
        )
      : [];

  return {
    services: filteredServices,
    products: filteredProducts,
  };
}
