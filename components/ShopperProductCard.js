'use client';

// From Uiverse.io by aadium - https://uiverse.io/aadium/rotten-lionfish-99
// MIT License, Copyright (c) aadium (Aadi Umrani), aadium (Aadi Umrani)
import { useState } from 'react';

const ASSOCIATE_TAG = 'sizefit7001-21';
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ShopperProductCard() {
  const [size, setSize] = useState('M');
  const query = `formal tunic size ${size}`;
  const shopHref = `https://www.amazon.in/s?${new URLSearchParams({ k: query, tag: ASSOCIATE_TAG })}`;

  return <article className="sf-uiverse-card" aria-label="Formal tunic Amazon search card">
    <div className="sf-uiverse-image">
      <svg viewBox="0 0 2048 2048" role="img" aria-labelledby="sf-tunic-title">
        <title id="sf-tunic-title">Illustration of a magenta tunic</title>
        <g>
          <path fill="#880E4F" d="M797 360c17 1 45-73 56-61 91 99 275 90 340 2 15-21 32 66 58 59v427H797V360z" />
          <path fill="#880E4F" d="M1787 1586c2 39 3 77 5 111l1 33h-255l-5-144h254zM517 1586l-5 144H257l1-33c1-34 3-72 5-111h254z" />
          <path fill="#C72464" d="M1236 355c99 2 284 19 330 120 37 82 68 153 94 221 26 69 47 133 64 200 20 79 35 225 46 384 7 103 12 212 17 311h-257l-28-595-61-153v777c0 73-59 132-132 132H741c-73 0-132-59-132-132v-776l-61 153-28 595H263c4-99 10-209 17-311 11-159 25-305 46-384 17-67 38-132 64-200 26-68 57-140 94-221 21-46 68-73 120-90 64-20 142-28 209-32 5 126 98 227 212 227 113 0 206-100 212-225z" />
          <path fill="#780B45" d="M1011 625c-128 0-207-158-205-271l21-33c18-27 30-35 32-7 7 88 55 221 165 230l-13 81zM1037 625c128 0 207-158 205-271l-21-33c-18-27-30-35-32-7-7 88-55 221-165 230l13 81z" />
          <path fill="#880E4F" d="M1051 776h-79l-17 332 166 135-70-467z" />
          <path fill="#F06292" d="M1121 1242l9 65-175 190 21-373 145 118zM982 608h78l37 208-142 292 27-500z" />
          <path fill="#FF6D00" d="M916 584c44 20 90 37 90 48 0 12-46 48-90 48-44 0-30-22-30-48 0-27-14-69 30-48zM1140 584c-44 20-90 37-90 48 0 12 46 48 90 48 44 0 30-22 30-48 0-27 14-69-30-48z" />
          <ellipse fill="#E65100" cx="1025" cy="632" rx="44" ry="43" />
        </g>
      </svg>
    </div>
    <h3 className="sf-uiverse-title">Formal Tunic Edit</h3>
    <p className="sf-uiverse-price">See live prices on Amazon</p>
    <fieldset className="sf-uiverse-sizes">
      <legend className="sf-uiverse-sr-only">Choose a size to include in your Amazon search</legend>
      {sizes.map(option => <label className="sf-uiverse-size" key={option}>
        <input type="radio" name="shopper-tunic-size" value={option} checked={size === option} onChange={() => setSize(option)} />
        <span>{option}</span>
      </label>)}
    </fieldset>
    <a className="sf-uiverse-shop" href={shopHref} target="_blank" rel="sponsored nofollow noopener noreferrer">Browse Amazon picks <span aria-hidden="true">↗</span></a>
  </article>;
}
