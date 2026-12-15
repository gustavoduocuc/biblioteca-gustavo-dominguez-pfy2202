import { useEffect, useState } from 'react';
import { isAbortError } from './isAbortError';

const loadingState = { status: 'loading', data: null, error: null };

function toSuccessState(data) {
  const isEmpty = Array.isArray(data) && data.length === 0;
  return { status: isEmpty ? 'empty' : 'success', data, error: null };
}

export function useRemoteData(load, dependencies) {
  const [state, setState] = useState(loadingState);

  useEffect(function fetchOnChange() {
    const controller = new AbortController();
    setState(loadingState);

    load(controller.signal)
      .then(function showData(data) {
        if (!controller.signal.aborted) {
          setState(toSuccessState(data));
        }
      })
      .catch(function showError(error) {
        if (controller.signal.aborted || isAbortError(error)) {
          return;
        }
        setState({ status: 'error', data: null, error });
      });

    return function cancel() {
      controller.abort();
    };
    // Las dependencias las define quien llama (por ejemplo, el slug), por eso el lint no puede comprobarlas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return state;
}
