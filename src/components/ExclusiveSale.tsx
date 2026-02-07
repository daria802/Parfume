import { useState, useEffect } from 'react';

export function ExclusiveSale() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <section className="py-24 lg:py-32 bg-[#1A1A1A] text-[#F5F2ED]">
      <div className="max-w-[1440px] mx-auto px-8 text-center">
        <p className="text-[#C5A059] tracking-[0.2em] text-sm mb-6 uppercase">
          Limited Time Offer
        </p>
        
        <h2 className="mb-8 text-[#F5F2ED]">
          The Archive Sale: -30%
        </h2>
        
        <p className="text-lg mb-12 text-[#F5F2ED]/70 max-w-2xl mx-auto">
          Discover timeless fragrances from our archives. Rare scents, exceptional prices.
        </p>
        
        {/* Countdown Timer */}
        <div className="flex justify-center gap-8 mb-12">
          <div className="flex flex-col items-center">
            <div className="bg-[#F5F2ED]/10 border border-[#F5F2ED]/20 rounded-lg px-6 py-4 min-w-[100px] mb-2">
              <span className="text-4xl text-[#C5A059]">{formatNumber(timeLeft.days)}</span>
            </div>
            <span className="text-sm text-[#F5F2ED]/60 uppercase tracking-wider">Days</span>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-[#F5F2ED]/10 border border-[#F5F2ED]/20 rounded-lg px-6 py-4 min-w-[100px] mb-2">
              <span className="text-4xl text-[#C5A059]">{formatNumber(timeLeft.hours)}</span>
            </div>
            <span className="text-sm text-[#F5F2ED]/60 uppercase tracking-wider">Hours</span>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-[#F5F2ED]/10 border border-[#F5F2ED]/20 rounded-lg px-6 py-4 min-w-[100px] mb-2">
              <span className="text-4xl text-[#C5A059]">{formatNumber(timeLeft.minutes)}</span>
            </div>
            <span className="text-sm text-[#F5F2ED]/60 uppercase tracking-wider">Minutes</span>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-[#F5F2ED]/10 border border-[#F5F2ED]/20 rounded-lg px-6 py-4 min-w-[100px] mb-2">
              <span className="text-4xl text-[#C5A059]">{formatNumber(timeLeft.seconds)}</span>
            </div>
            <span className="text-sm text-[#F5F2ED]/60 uppercase tracking-wider">Seconds</span>
          </div>
        </div>
        
        <button className="bg-[#C5A059] text-[#1A1A1A] px-10 py-4 rounded-lg hover:bg-[#C5A059]/90 transition-colors">
          Shop Archive Sale
        </button>
      </div>
    </section>
  );
}
