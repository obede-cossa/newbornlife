import type { Photo as PhotoData } from '../../types';
import { Photo } from '../ui/Photo';

export function MidwifePortrait({ photo }: { photo: PhotoData }) {
  return (
    <Photo photo={photo} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-[10rem] rounded-b-3xl shadow-soft" />
  );
}
