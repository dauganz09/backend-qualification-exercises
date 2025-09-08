export type Value = string | number | boolean | null | undefined |
  Date | Buffer | Map<unknown, unknown> | Set<unknown> |
  Array<Value> | { [key: string]: Value };

/**
 * Transforms JavaScript scalars and objects into JSON
 * compatible objects.
 */
export function serialize(value: Value): unknown {
  if (value === null || value === undefined) {
    return value
  }
  
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  
  if (value instanceof Date) {
    return { __t: 'Date', __v: value.getTime() };
  }
  
  if (value instanceof Buffer) {
    return { __t: 'Buffer', __v: Array.from(value) };
  }
  
  if (value instanceof Map) {
    return { __t: 'Map', __v: Array.from(value.entries()).map(([k, v]) => [serialize(k as Value), serialize(v as Value)]) };
  }
  
  if (value instanceof Set) {
    return { __t: 'Set', __v: Array.from(value).map(v => serialize(v as Value)) };
  }
  
  if (Array.isArray(value)) {
    return value.map(v => serialize(v));
  }
  
  if (typeof value === 'object') {
    const result: { [key: string]: unknown } = {};
    for (const [key, val] of Object.entries(value)) {
      result[key] = serialize(val);
    }
    return result;
  }
  
  return value;
}

/**
 * Transforms JSON compatible scalars and objects into JavaScript
 * scalar and objects.
 */
export function deserialize<T = unknown>(value: unknown): T {
  if (value === null || value === undefined) {
    return value as T;
  }
  
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value as T;
  }
  
  if (typeof value === 'object' && value !== null) {
    const obj = value as any;
    
    if (obj.__t === 'Date') {
      return new Date(obj.__v) as T;
    }
    
    if (obj.__t === 'Buffer') {
      return Buffer.from(obj.__v) as T;
    }
    
    if (obj.__t === 'Map') {
      const map = new Map();
      for (const [k, v] of obj.__v) {
        map.set(deserialize(k), deserialize(v));
      }
      return map as T;
    }
    
    if (obj.__t === 'Set') {
      const set = new Set();
      for (const v of obj.__v) {
        set.add(deserialize(v));
      }
      return set as T;
    }
    
    if (Array.isArray(obj)) {
      return obj.map(v => deserialize(v)) as T;
    }
    
    const result: { [key: string]: unknown } = {};
    for (const [key, val] of Object.entries(obj)) {
      result[key] = deserialize(val);
    }
    return result as T;
  }
  
  return value as T;
}
