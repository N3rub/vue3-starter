/**
 * Represents a standard Laravel API Resource response.
 * The actual data is wrapped in a `data` property.
 */
export interface ApiResource<T> {
  data: T;
}

/**
 * Represents the `links` object in a paginated response.
 */
export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

/**
 * Represents a single link item within the `meta.links` array of a paginated response.
 */
export interface MetaLink {
  url: string | null;
  label: string;
  active: boolean;
}

/**
 * Represents the `meta` object in a paginated response.
 */
export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: MetaLink[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}

/**
 * Represents a complete paginated API response from Laravel.
 * The `data` property contains an array of items.
 */
export interface PaginatedResponse<T> {
  data: T[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

/**
 * Represents a validation error response (HTTP 422) from Laravel.
 * The `errors` object contains field names as keys and an array of error messages as values.
 */
export interface ValidationErrorResponse {
  message: string;
  errors: Record<string, string[]>;
}
