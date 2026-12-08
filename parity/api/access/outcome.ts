export interface Outcome {
  status: number;
  access: 'allowed' | 'denied' | 'filtered';
  total?: number;
  rows?: string[];
}

interface Collection {
  'hydra:member': { '@id': string }[];
  'hydra:totalItems'?: number;
}

export function isCollection(body: unknown): body is Collection {
  return (
    typeof body === 'object' &&
    body !== null &&
    Array.isArray((body as Collection)['hydra:member'])
  );
}

/**
 * What a call tells about access: 403 is denied, any other status is allowed.
 * An allowed collection also records its total and the sorted ids of its rows,
 * and is filtered when its total is below the reference total of the same route.
 * Response bodies are not recorded.
 */
export function outcome(
  status: number,
  body: unknown,
  referenceTotal?: number,
): Outcome {
  if (status === 403) return { status, access: 'denied' };
  if (status < 200 || status > 299 || !isCollection(body)) {
    return { status, access: 'allowed' };
  }
  const members = body['hydra:member'];
  const total = body['hydra:totalItems'] ?? members.length;
  return {
    status,
    access:
      referenceTotal !== undefined && total < referenceTotal
        ? 'filtered'
        : 'allowed',
    total,
    rows: members.map((member) => member['@id']).sort(),
  };
}
