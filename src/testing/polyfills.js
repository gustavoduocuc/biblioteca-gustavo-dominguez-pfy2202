// Msw/node corre sobre el Jest 27 de CRA (jsdom), que no trae varias APIs web de Node.
// Este archivo se importa primero en setupTests.js, antes de cargar msw.
const { TextDecoder, TextEncoder } = require('util');
const { ReadableStream, TransformStream, WritableStream } = require('stream/web');
const { BroadcastChannel } = require('worker_threads');

// Jsdom no expone el fetch de Node y el de whatwg-fetch devuelve cuerpos vacíos con MSW:
// se toman las clases del contexto principal de Node.
const nodeGlobal = require('vm').runInThisContext('globalThis');

Object.assign(global, {
  TextDecoder,
  TextEncoder,
  ReadableStream,
  TransformStream,
  WritableStream,
  BroadcastChannel,
  fetch: nodeGlobal.fetch,
  Request: nodeGlobal.Request,
  Response: nodeGlobal.Response,
  Headers: nodeGlobal.Headers,
  FormData: nodeGlobal.FormData,
  // El Request de Node rechaza el AbortSignal de jsdom: ambos deben venir de Node.
  AbortController: nodeGlobal.AbortController,
  AbortSignal: nodeGlobal.AbortSignal,
});
