import React from 'react';

type Props = {
  compact?: boolean
}

const HeroCTAButton = ({ compact = false }: Props) => {
  const reflectStyle = { WebkitBoxReflect: 'below 0px linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.4))' };

  // Reduced default sizing for a sleeker, professional CTA
  const sizes = compact
    ? 'px-3 py-2 text-sm min-w-[110px] min-h-[44px]'
    : 'px-4 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-3 md:py-3 text-sm sm:text-base md:text-lg min-w-[140px] sm:min-w-[180px] md:min-w-[220px] min-h-[48px] sm:min-h-[56px] md:min-h-[64px]';

  const baseButton = [
    'inline-flex',
    'items-center',
    'justify-center',
    'mx-auto',
    'bg-gradient-to-r from-red-500 to-orange-500',
    'rounded-full',
    'shadow-xl',
    'group-hover:shadow-2xl',
    'group-hover:shadow-red-600',
    'shadow-red-600',
    'uppercase',
    'font-serif',
    'tracking-widest',
    'relative',
    'overflow-hidden',
    'group',
    'text-transparent',
    'cursor-pointer',
    'z-10',
    'hover:saturate-[1.15]',
    'active:saturate-[1.4]',
  ].join(' ');

  const afterStyles = 'after:absolute after:rounded-full after:bg-red-200 after:h-[85%] after:w-[95%] after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2';

  const overlayBase = 'absolute inset-0 z-40 transition-all duration-300 tracking-widest flex items-center justify-center pointer-events-none';
  const primaryGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-600';
  const secondaryGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-pink-700';

  return (
    <button style={reflectStyle} className={`${sizes} ${baseButton} ${afterStyles}`} aria-label="AuraStyle CTA">
      {!compact && <span className="sr-only">AuraStyle CTA</span>}

      {/* Default: show WELCOME. On hover WELCOME moves up and AuraStyle slides into center */}
      <p className={`${overlayBase} font-semibold translate-y-0 group-hover:-translate-y-full ${primaryGradient} text-xs sm:text-sm md:text-base lg:text-lg`}>
        WELCOME
      </p>

      <p className={`${overlayBase} font-extrabold translate-y-full group-hover:translate-y-0 ${secondaryGradient} text-sm sm:text-base md:text-lg lg:text-xl`}>
        AuraStyle
      </p>

      <svg className="absolute w-full h-full scale-x-125 rotate-180 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 group-hover:animate-none animate-pulse group-hover:-translate-y-[45%] transition-all duration-300" viewBox="0 0 2400 800" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sssurf-grad" y2="100%" x2="50%" y1="0%" x1="50%">
            <stop offset="0%" stopOpacity={1} stopColor="hsl(37, 99%, 67%)" />
            <stop offset="100%" stopOpacity={1} stopColor="hsl(316, 73%, 52%)" />
          </linearGradient>
        </defs>
        <g transform="matrix(1,0,0,1,0,-91.0877685546875)" fill="url(#sssurf-grad)">
          <path opacity="0.05" transform="matrix(1,0,0,1,0,35)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="0.21" transform="matrix(1,0,0,1,0,70)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="0.37" transform="matrix(1,0,0,1,0,105)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="0.53" transform="matrix(1,0,0,1,0,140)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="0.68" transform="matrix(1,0,0,1,0,175)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="0.84" transform="matrix(1,0,0,1,0,210)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
          <path opacity="1" transform="matrix(1,0,0,1,0,245)" d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z" />
        </g>
      </svg>
      <svg className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] group-hover:-translate-y-[33%] group-hover:scale-95 transition-all duration-500 z-40 fill-red-500" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,288L9.2,250.7C18.5,213,37,139,55,133.3C73.8,128,92,192,111,224C129.2,256,148,256,166,256C184.6,256,203,256,222,250.7C240,245,258,235,277,213.3C295.4,192,314,160,332,170.7C350.8,181,369,235,388,229.3C406.2,224,425,160,443,122.7C461.5,85,480,75,498,74.7C516.9,75,535,85,554,101.3C572.3,117,591,139,609,170.7C627.7,203,646,245,665,256C683.1,267,702,245,720,245.3C738.5,245,757,267,775,266.7C793.8,267,812,245,831,234.7C849.2,224,868,224,886,218.7C904.6,213,923,203,942,170.7C960,139,978,85,997,53.3C1015.4,21,1034,11,1052,48C1070.8,85,1089,171,1108,197.3C1126.2,224,1145,192,1163,197.3C1181.5,203,1200,245,1218,224C1236.9,203,1255,117,1274,106.7C1292.3,96,1311,160,1329,170.7C1347.7,181,1366,139,1385,128C1403.1,117,1422,139,1431,149.3L1440,160L1440,320L1430.8,320C1421.5,320,1403,320,1385,320C1366.2,320,1348,320,1329,320C1310.8,320,1292,320,1274,320C1255.4,320,1237,320,1218,320C1200,320,1182,320,1163,320C1144.6,320,1126,320,1108,320C1089.2,320,1071,320,1052,320C1033.8,320,1015,320,997,320C978.5,320,960,320,942,320C923.1,320,905,320,886,320C867.7,320,849,320,831,320C812.3,320,794,320,775,320C756.9,320,738,320,720,320C701.5,320,683,320,665,320C646.2,320,628,320,609,320C590.8,320,572,320,554,320C535.4,320,517,320,498,320C480,320,462,320,443,320C424.6,320,406,320,388,320C369.2,320,351,320,332,320C313.8,320,295,320,277,320C258.5,320,240,320,222,320C203.1,320,185,320,166,320C147.7,320,129,320,111,320C92.3,320,74,320,55,320C36.9,320,18,320,9,320L0,320Z" fillOpacity={1} />
      </svg>
    </button>
  )
}

export default HeroCTAButton;

