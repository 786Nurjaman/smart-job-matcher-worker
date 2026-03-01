/**
 * Get response
 * @interface IGetResponse
 * @description Interface for get response with message and data
 */
export interface IGetResponse {
  message: string;
  data?: any;
}

/**
 * Create response
 * @interface ICreateResponse
 * @description Interface for create response
 */
export interface ICreateResponse {
  message: string;
}

/**
 * Delete response
 * @interface IDeleteResponse
 * @description Interface for delete response
 */
export interface IDeleteResponse {
  message: string;
  status?: boolean;
}
/**
 * Common modifiable object
 * @interface CommonModifiableObject
 * @description Interface for common modifiable object
 */
export interface CommonModifiableObject {
  [key: string]: any;
}

/**
 * Response message
 * @interface IResponseMessage
 * @description Interface for response message
 */
export interface IResponseMessage {
  [key: string]: CommonModifiableObject;
}


/**
 * Get pagination
 * @interface IGetPagination
 * @description Interface for get pagination
 */
export interface IGetPagination {
  limit: number;
  offset: number;
}
/**
 * Paginate response
 * @interface IPaginateResponse
 * @description Interface for paginate response
 */
export interface IPaginateResponse {
  message?: string;
  currentPage?: number;
  totalItems?: number;
  totalPages?: number;
  rows?: any[];
}

/**
 * Validate strategy
 * @interface IValidateStrategy
 * @description Interface for validate strategy
 */
export interface IValidateStrategy {
  sub?: number;
  email?: string;
  phone?: string;
  role?: string;
}
