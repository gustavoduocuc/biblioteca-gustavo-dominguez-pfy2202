import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { selectGenresState } from '../catalog/catalogSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { genreSelected, selectGenre } from './filtersSlice';

export function useGenreSearchParam() {
  const dispatch = useAppDispatch();
  const genre = useAppSelector(selectGenre);
  const genres = useAppSelector(selectGenresState);
  const searchParamsTuple = useSearchParams();
  const searchParams = searchParamsTuple[0];
  const setSearchParams = searchParamsTuple[1];

  useEffect(
    function hydrateFromUrl() {
      const fromUrl = searchParams.get('genero');
      if (!fromUrl) {
        return;
      }
      if (genres.status !== 'succeeded') {
        if (genre !== fromUrl) {
          dispatch(genreSelected(fromUrl));
        }
        return;
      }
      const isKnown = genres.items.some(function matches(item) {
        return item.id === fromUrl;
      });
      if (isKnown && genre !== fromUrl) {
        dispatch(genreSelected(fromUrl));
        return;
      }
      if (!isKnown && genre === fromUrl) {
        dispatch(genreSelected(null));
      }
    },
    [dispatch, genre, genres.items, genres.status, searchParams]
  );

  useEffect(
    function writeToUrl() {
      const current = searchParams.get('genero');
      if (genre === null || genre === undefined) {
        if (current) {
          setSearchParams({}, { replace: true });
        }
        return;
      }
      if (current !== genre) {
        setSearchParams({ genero: genre }, { replace: true });
      }
    },
    [genre, searchParams, setSearchParams]
  );
}
