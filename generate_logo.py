import os
import xml.etree.ElementTree as ET

# Generate SVG logo
svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="terracottaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A94730" />
      <stop offset="100%" stop-color="#853A2B" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DCA58B" />
      <stop offset="50%" stop-color="#F7EFE6" />
      <stop offset="100%" stop-color="#DCA58B" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#633B2E" flood-opacity="0.3"/>
    </filter>
  </defs>

  <!-- Outer Ring with Terracotta -->
  <circle cx="256" cy="256" r="240" fill="url(#terracottaGrad)" filter="url(#shadow)"/>
  
  <!-- Outer Gold Border -->
  <circle cx="256" cy="256" r="226" fill="none" stroke="url(#goldGrad)" stroke-width="6"/>
  <circle cx="256" cy="256" r="220" fill="none" stroke="#633B2E" stroke-width="2" stroke-dasharray="8 6"/>

  <!-- Inner Warm Cream Background -->
  <circle cx="256" cy="256" r="195" fill="#F7EFE6" stroke="#DCA58B" stroke-width="5"/>

  <!-- Sun rays / Lotus petal accents -->
  <g opacity="0.15" fill="#A94730">
    <circle cx="256" cy="256" r="160" />
  </g>

  <!-- Central Shield / Badge -->
  <circle cx="256" cy="256" r="145" fill="#FFFFFF" stroke="#E8D8CA" stroke-width="4"/>
  <circle cx="256" cy="256" r="135" fill="none" stroke="#A94730" stroke-width="2"/>

  <!-- MB Monogram Letters -->
  <text x="256" y="245" font-family="'Georgia', 'Times New Roman', serif" font-weight="900" font-size="110" fill="#A94730" text-anchor="middle" letter-spacing="-2">MB</text>
  
  <!-- Ribbon or subtitle -->
  <path d="M 150 285 L 362 285 L 340 315 L 172 315 Z" fill="#853A2B" />
  <text x="256" y="306" font-family="'Segoe UI', 'Arial', sans-serif" font-weight="700" font-size="20" fill="#F7EFE6" text-anchor="middle" letter-spacing="4">JC PORTAL</text>

  <!-- Year / Devnandra -->
  <text x="256" y="348" font-family="'Segoe UI', 'Arial', sans-serif" font-weight="600" font-size="16" fill="#633B2E" text-anchor="middle" letter-spacing="1">DEVNANDRA • ESTD 2001</text>
  
  <!-- Top Circular Text in Terracotta Ring -->
  <path id="textArcTop" d="M 95 256 A 161 161 0 0 1 417 256" fill="none"/>
  <text fill="#FFFFFF" font-family="'Segoe UI', 'Arial', sans-serif" font-size="18" font-weight="bold" letter-spacing="2">
    <textPath href="#textArcTop" startOffset="50%" text-anchor="middle">
      MAHATMA BASWESHWAR JR COLLEGE
    </textPath>
  </text>

  <!-- Bottom Circular Text in Terracotta Ring -->
  <path id="textArcBottom" d="M 417 256 A 161 161 0 0 1 95 256" fill="none"/>
  <text fill="#F0D6C5" font-family="'Segoe UI', 'Arial', sans-serif" font-size="17" font-weight="bold" letter-spacing="2">
    <textPath href="#textArcBottom" startOffset="50%" text-anchor="middle">
      ★ MAHARASHTRA STATE BOARD ★
    </textPath>
  </text>
</svg>'''

os.makedirs('frontend/public/assets', exist_ok=True)
with open('frontend/public/assets/mbjc-logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content)

print("Created frontend/public/assets/mbjc-logo.svg")
