import axios from 'axios';
import * as crypto from 'crypto';
import * as moment from 'moment';

import { PAGINATE_SETTINGS } from '../constants';
import { IGetPagination, IPaginateResponse } from '../interfaces';

export class CommonHelper {
  /**
   * Checks if the given value is valid as phone number
   * @param {String} number
   * @return {Boolean}
   */
  static isAValidPhoneNumber(number: string): boolean {
    return /^[\d\+\-\(\) ]+$/.test(number);
  }

  /**
   * Generate a secure random client secret
   * @return {String}
   */
  static generateClientSecret(): string {
    return crypto.randomBytes(50).toString('base64url');
  }

  /**
   * Get pagination
   * @param {Number} page
   * @param {Number} size
   * @returns {IGetPagination}
   */
  static getPagination(page: number, size: number): IGetPagination {
    const limit = size ? +size : PAGINATE_SETTINGS.limit;
    const offset = page ? (page - 1) * limit : 0;

    return { limit, offset };
  }

  /**
   * Get paging data
   * @param {Object} data
   * @param {Number} page
   * @param {Number} limit
   * @returns {IPaginateResponse}
   */
  static getPagingData = (
    data: { count?: number; rows: any[] },
    page: number,
    limit: number
  ): IPaginateResponse => {
    const { count, rows } = data;
    const currentPage = page ? page : 1;
    let totalPages = 0;
    const totalItems = count ? count : 0;
    if (totalItems !== 0) {
      totalPages = Math.ceil(totalItems / limit);
    }

    return { totalItems, totalPages, currentPage, rows };
  };

  /**
   * Custom decrypt
   * @param {String} encryptedData
   * @param {Number | String} key
   * @returns {String}
   */
  static customDecrypt = (
    encryptedData: string,
    key: number | string
  ): string => {
    // Decode from Base64 to string
    const decodedData = Buffer.from(encryptedData, 'base64').toString('utf-8');
    let decryptedData = null;
    if (typeof key === 'number') {
      decryptedData = (Number(decodedData) - 17) / key;
    } else {
      decryptedData = decodedData
        .split('')
        .map(
          (char, index) =>
            char.charCodeAt(0) ^ key.charCodeAt(index % key.length)
        )
        .map((code) => String.fromCharCode(code))
        .join('');
    }
    return decryptedData;
  };

  /**
   * Sanitizes a search term by escaping special characters that could be used for SQL injection
   * @param searchTerm The search term to sanitize
   * @returns The sanitized search term
   */
  static sanitizeSearchTerm = (searchTerm: string): string => {
    // Replace special characters with their escaped versions
    if (searchTerm)
      return searchTerm
        .replace(/[\\]/g, '\\\\')
        .replace(/[%_]/g, '\\$&')
        .replace(/[']/g, "''");
    return searchTerm;
  };

  /**
   * Verify Google Access Token
   * @param accessToken The Google access token to verify
   * @returns The token information if valid
   * @throws Error if the token is invalid
   */
  static verifyGoogleAccessToken = async (
    accessToken: string
  ): Promise<any> => {
    const url = `https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${accessToken}`;

    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Error verifying Google access token:', error);
      throw new Error('Invalid token');
    }
  };

  /**
   * Generate secure random token with timestamp
   * Token format: base64(JSON({token: randomHex, timestamp: ISOString}))
   * @returns string
   */
  static generateToken(): string {
    const randomToken = crypto.randomBytes(32).toString('hex');
    const timestamp = moment().toISOString();
    const tokenData = {
      token: randomToken,
      timestamp: timestamp,
    };
    return Buffer.from(JSON.stringify(tokenData)).toString('base64');
  }

  /**
   * Decode token and extract token data
   * Uses base64 decoding similar to customDecrypt but for token structure
   * @param encodedToken - Base64 encoded token
   * @returns {token: string, timestamp: string} | null
   */
  static decodeToken(
    encodedToken: string
  ): { token: string; timestamp: string } | null {
    try {
      // Decode from Base64 to string (similar to customDecrypt first step)
      const decoded = Buffer.from(encodedToken, 'base64').toString('utf-8');
      const tokenData = JSON.parse(decoded);
      return tokenData;
    } catch (error) {
      return null;
    }
  }
  static slugify(
    text: string,
    options: {
      separator?: string;
      lowercase?: boolean;
      strict?: boolean;
      maxLength?: number | null;
    } = {}
  ) {
    const {
      separator = '-',
      lowercase = true,
      strict = false,
      maxLength = null,
    } = options;

    if (!text) return '';

    // Character replacements map for common special characters
    const charMap = {
      à: 'a',
      á: 'a',
      â: 'a',
      ã: 'a',
      ä: 'a',
      å: 'a',
      æ: 'ae',
      ç: 'c',
      è: 'e',
      é: 'e',
      ê: 'e',
      ë: 'e',
      ì: 'i',
      í: 'i',
      î: 'i',
      ï: 'i',
      ñ: 'n',
      ò: 'o',
      ó: 'o',
      ô: 'o',
      õ: 'o',
      ö: 'o',
      ø: 'o',
      ù: 'u',
      ú: 'u',
      û: 'u',
      ü: 'u',
      ý: 'y',
      ÿ: 'y',
      ā: 'a',
      ă: 'a',
      ą: 'a',
      ć: 'c',
      č: 'c',
      ď: 'd',
      đ: 'd',
      ē: 'e',
      ė: 'e',
      ę: 'e',
      ě: 'e',
      ğ: 'g',
      ī: 'i',
      į: 'i',
      ı: 'i',
      ł: 'l',
      ń: 'n',
      ň: 'n',
      ō: 'o',
      ő: 'o',
      ř: 'r',
      ś: 's',
      š: 's',
      ť: 't',
      ū: 'u',
      ů: 'u',
      ű: 'u',
      ź: 'z',
      ż: 'z',
      ž: 'z',
      ß: 'ss',
      þ: 'th',
      ð: 'dh',
      '&': 'and',
      '@': 'at',
      '©': 'c',
      '®': 'r',
      '™': 'tm',
    };

    let slug = text.toString();

    // Convert to lowercase if needed
    if (lowercase) {
      slug = slug.toLowerCase();
    }

    // Replace special characters with their ASCII equivalents
    slug = slug
      .split('')
      .map((char) => charMap[char] || char)
      .join('');

    if (strict) {
      // Strict mode: remove everything except alphanumeric and separator
      const escapedSep = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(`[^a-z0-9${escapedSep}]`, 'gi');
      slug = slug.replace(pattern, separator);
    } else {
      // Replace spaces and common punctuation with separator
      slug = slug.replace(/[\s_]+/g, separator);
      slug = slug.replace(/[^\w\-]+/g, separator);
    }

    // Remove consecutive separators
    const separatorPattern = new RegExp(`${separator}{2,}`, 'g');
    slug = slug.replace(separatorPattern, separator);

    // Trim separators from start and end
    const trimPattern = new RegExp(`^${separator}+|${separator}+$`, 'g');
    slug = slug.replace(trimPattern, '');

    // Apply max length if specified
    if (maxLength && slug.length > maxLength) {
      slug = slug.substring(0, maxLength);
      // Trim separator from end again if cutting created one
      slug = slug.replace(new RegExp(`${separator}+$`), '');
    }

    return slug;
  }
}
