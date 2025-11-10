declare module 'js-cookie' {
  type CookieAttributes = {
    expires?: number | Date;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: 'lax' | 'strict' | 'none';
    [key: string]: any;
  };

  function get(name: string): string | undefined;
  function get(): Record<string, string>;
  function set(name: string, value: string | object, options?: CookieAttributes): void;
  function remove(name: string, options?: CookieAttributes): void;

  const Cookies: {
    get: typeof get;
    set: typeof set;
    remove: typeof remove;
  };

  export default Cookies;
}
