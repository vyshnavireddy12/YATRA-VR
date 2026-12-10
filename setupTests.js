// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

global.TextDecoder = TextDecoder;
global.TextEncoder = TextEncoder;

jest.mock('axios', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock('maplibre-gl', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('react-maplibre-gl', () => ({
  Marker: () => null,
}));

jest.mock('@maptiler/geocoding-control/maplibregl', () => ({
  GeocodingControl: () => null,
}));

jest.mock('swiper/react', () => ({
  Swiper: ({ children }) => children,
  SwiperSlide: ({ children }) => children,
}), { virtual: true });

jest.mock('swiper/modules', () => ({
  Pagination: {},
  Autoplay: {},
}), { virtual: true });

jest.mock('swiper/css', () => ({}), { virtual: true });
jest.mock('swiper/css/pagination', () => ({}), { virtual: true });
jest.mock('swiper/css/navigation', () => ({}), { virtual: true });
jest.mock('swiper/css/effect-coverflow', () => ({}), { virtual: true });
jest.mock('swiper/css/zoom', () => ({}), { virtual: true });

jest.mock('aframe', () => ({}));
jest.mock('./components/Image360', () => () => null);

window.URL.createObjectURL = jest.fn(() => 'blob:test');
window.URL.revokeObjectURL = jest.fn();
