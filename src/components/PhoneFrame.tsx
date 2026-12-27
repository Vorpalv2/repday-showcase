import Image from 'next/image';

type PhoneFrameProps = {
  src: string;
  alt: string;
  dark?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

export function PhoneFrame({
  src,
  alt,
  dark = false,
  priority = false,
  className = 'w-[268px] sm:w-[292px]',
  sizes = '(max-width: 640px) 270px, 295px',
}: PhoneFrameProps) {
  return (
    <div className={`${dark ? 'phone-bezel-dark' : 'phone-bezel'} ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={924}
        height={2000}
        priority={priority}
        sizes={sizes}
        className="block w-full h-auto"
      />
    </div>
  );
}
