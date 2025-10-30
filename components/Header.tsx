
import React, { useState, useRef, useEffect } from 'react';
import { Currency, ExchangeRates, User } from '../types';
import { ChevronDownIcon, SunIcon } from './icons/Icons';

interface HeaderProps {
  currentUser: User;
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  exchangeRates: ExchangeRates;
}

const Header: React.FC<HeaderProps> = ({ currentUser, currentCurrency, onCurrencyChange, exchangeRates }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currencies = Object.keys(exchangeRates) as Currency[];

  const handleCurrencySelect = (currency: Currency) => {
    onCurrencyChange(currency);
    setIsOpen(false);
  };
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-primary">
              SkillLink
            </div>
             {currentUser.isMonkMode && (
                <div className="flex items-center gap-1.5 text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">
                  <SunIcon className="w-4 h-4" />
                  <span className="font-medium">Monk Mode</span>
                </div>
              )}
          </div>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <span>{currentCurrency}</span>
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div className="absolute right-0 mt-2 w-28 bg-white rounded-md shadow-lg border z-10">
                <div className="py-1">
                  {currencies.map(currency => (
                    <button
                      key={currency}
                      onClick={() => handleCurrencySelect(currency)}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {currency}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;