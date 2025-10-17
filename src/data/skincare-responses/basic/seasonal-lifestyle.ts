import { type ManualResponse } from '../types';

export const seasonalResponses: ManualResponse[] = [
  {
    id: 'seasonal_summer',
    keywords: ['musim panas', 'cuaca panas', 'lembab', 'berkeringat', 'skincare panas', 'kulit berminyak panas', 'musim hujan'],
    priority: 10,
    response: `☀️ **SUMMER SKINCARE ADJUSTMENTS:**

🌡️ **SUMMER SKIN CHALLENGES:**
• **Increased oil production** dari heat & humidity
• **More sweating** = clogged pores
• **UV exposure** meningkat  
• **Dehydration** dari AC & sun
• **Makeup melting** faster

🧴 **SUMMER ROUTINE SWAPS:**

**🌅 AM UPGRADES:**
• **Gel cleanser** > cream cleanser  
• **Lighter moisturizer** (gel/lotion vs cream)
• **Higher SPF** (50+ vs 30)
• **Antioxidant serum** (Vit C + E)
• **Setting spray/powder** untuk makeup

**🌙 PM ADDITIONS:**
• **Double cleansing** mandatory (sweat + sunscreen)
• **BHA 2-3x/week** untuk excess oil
• **Hydrating toner** untuk AC dehydration
• **Cooling masks** 2x/week

⚡ **SUMMER HERO PRODUCTS:**
• **Oil-absorbing primer:** Maybelline Baby Skin
• **Mattifying moisturizer:** Neutrogena Oil-Free  
• **Sweat-proof SPF:** Biore Aqua Rich, Somethinc Holyshield
• **Cooling toner:** Hada Labo Shirojyun, Pixi Glow Tonic
• **Clay masks:** Freeman Charcoal, Aztec Secret

💡 **SUMMER SURVIVAL TIPS:**
• **Blotting papers** > tissue (less disruption)
• **Face mist** throughout day (thermal water)
• **Ice cube massage** morning untuk depuffing  
• **Silk/satin pillowcase** (less heat retention)
• **Hair off face** saat tidur (prevent transfer)

🚫 **AVOID IN SUMMER:**
• Heavy, occlusive creams
• Oil-based products di AM
• Over-exfoliation (sun sensitivity)
• New strong actives (more photosensitive)

Current summer struggle: excess oil, makeup melting, atau sunscreen issues? 🏖️`,
    category: 'basic',
    tags: ['seasonal', 'summer', 'humidity', 'oil-control', 'spf']
  },
  {
    id: 'seasonal_winter',
    keywords: ['musim dingin', 'cuaca dingin', 'ac dingin', 'kulit kering dingin', 'skincare dingin', 'ruangan ber-ac'],
    priority: 10,
    response: `❄️ **WINTER SKINCARE SURVIVAL:**

🧊 **WINTER SKIN CHALLENGES:**
• **Reduced humidity** = dehydration
• **Cold wind** strips natural oils
• **Indoor heating/AC** further drying
• **Less sun** but still need SPF
• **Barrier damage** dari temperature shock

🛡️ **WINTER BARRIER REPAIR ROUTINE:**

**🌅 AM PROTECTION:**
• **Gentle cream cleanser** (no foaming)
• **Hydrating toner/essence** 
• **Serum layering** (HA + ceramides)
• **Rich moisturizer** 
• **SPF 30+** (snow reflects UV!)

**🌙 PM RECOVERY:**
• **Oil cleanser** (if wearing makeup/SPF)
• **Gentle cleanser**
• **Hydrating treatments** (sheet masks)
• **Face oil** (rosehip, argan, squalane)
• **Occlusive cream** atau sleeping mask

💧 **HYDRATION HEROES:**
• **Hyaluronic Acid:** Hada Labo, The Ordinary
• **Ceramides:** CeraVe, Vanicream  
• **Squalane:** The Ordinary, Biossance
• **Face oils:** Rosehip (anti-aging), Jojoba (all skin)
• **Sleeping masks:** Laneige, Cosrx Rice Overnight

🔧 **WINTER ROUTINE ADJUSTMENTS:**
• **Reduce exfoliation** (1x/week max)
• **Skip drying actives** if compromised barrier
• **Layer hydration** (toner → serum → oil → cream)
• **Humidifier** in bedroom (40-60% humidity)
• **Gentle everything** - cleansers, towels, fabrics

⚠️ **WINTER WARNING SIGNS:**
• **Tightness** after cleansing
• **Flaking/peeling** 
• **Increased sensitivity**
• **Makeup not sitting well**
• **Itchiness/irritation**

🆘 **EMERGENCY DRY SKIN PROTOCOL:**
1. **Stop all actives** temporarily
2. **Gentle cleanser only**  
3. **Heavy moisturizer** + face oil
4. **Overnight occlusive** (Vaseline/Aquaphor)
5. **Hydrating sheet mask** daily

Indoor heating/AC situation gimana? Kulit jadi kering atau malah breakout? ❄️`,
    category: 'basic',
    tags: ['seasonal', 'winter', 'dry-skin', 'barrier-repair', 'hydration']
  }
];

export const lifestyleResponses: ManualResponse[] = [
  {
    id: 'skincare_exercise',
    keywords: ['olahraga', 'gym', 'fitness', 'berkeringat', 'setelah olahraga', 'workout', 'jogging', 'lari'],
    priority: 11,
    response: `🏋️ **SKINCARE & EXERCISE:**

💪 **PRE-WORKOUT SKINCARE:**
• **Skip heavy products** yang bisa block pores
• **Light moisturizer + SPF** (outdoor exercise)
• **Remove makeup** sebelum workout
• **Tie hair back** dari wajah
• **Clean towel** ready untuk wipe sweat

💦 **DURING WORKOUT:**
• **Pat sweat** don't wipe harshly
• **Clean hands** before touching face
• **Avoid touching face** altogether if possible
• **Stay hydrated** (internal glow!)

🚿 **POST-WORKOUT ROUTINE:**
**IMMEDIATELY AFTER:**
• **Rinse face** dengan air dingin (close pores)
• **Pat dry** gently
• **Light moisturizer** jika perlu

**FULL ROUTINE (Within 1 hour):**
• **Gentle cleanser** remove sweat & bacteria
• **Toner/treatment** as usual
• **Moisturizer** untuk restore hydration
• **Spot treatment** jika ada breakout potential

🎯 **EXERCISE-RELATED SKIN ISSUES:**

**🔥 HEAT RASH:**
• **Cool compress** post-workout
• **Loose, breathable clothing**
• **Antifungal powder** untuk friction areas
• **Skip heavy products** temporary

**💥 EXERCISE BREAKOUTS:**
• **Shower immediately** after gym
• **Clean gym towel** every use  
• **Wipe gym equipment** before use
• **BHA treatment** for post-workout routine
• **Change workout clothes** immediately

**😵 POST-WORKOUT REDNESS:**
• **Cold water rinse** 
• **Calming ingredients** (aloe, centella)
• **Skip actives** that day
• **Hydrating sheet mask** di malam

🧴 **GYM BAG SKINCARE ESSENTIALS:**
• **Micellar water** (quick cleanse)
• **Face wipes** (emergency only)
• **Light moisturizer** 
• **SPF** (outdoor activities)
• **Hair ties** clean ones!

💡 **SKINCARE-FRIENDLY EXERCISE TIPS:**
• **Morning workout** = simpler AM routine
• **Evening workout** = full PM routine after
• **Swimming** = immediate gentle cleanser (chlorine harsh)
• **Yoga** = minimal products (poses + sweat)

Type exercise apa yang sering dilakukan? Indoor/outdoor? Skin issues after workout? 💪`,
    category: 'basic',
    tags: ['lifestyle', 'exercise', 'workout', 'sweat', 'post-workout']
  },
  {
    id: 'skincare_makeup',
    keywords: ['makeup', 'foundation', 'concealer', 'primer', 'bedak', 'base makeup', 'kosmetik', 'make up'],
    priority: 11,
    response: `💄 **SKINCARE + MAKEUP HARMONY:**

🎨 **PREP SKIN FOR MAKEUP:**

**💧 HYDRATION BASE:**
• **Moisturizer** fully absorbed (wait 10-15 min)
• **SPF** as base layer
• **Primer** untuk smooth canvas & longevity
• **Eye cream** to prevent concealer settling

**⏰ TIMING IS KEY:**
• **AM skincare** 30 min before makeup
• **Let each layer absorb** before next
• **Sunscreen** last skincare step
• **Primer** first makeup step

🛡️ **MAKEUP-FRIENDLY SKINCARE:**

**✅ GOOD UNDER MAKEUP:**
• **Gel moisturizers** (fast-absorbing)
• **Silicone-based primers**
• **Mineral SPF** (less likely to pill)
• **Matte-finish products**

**❌ AVOID UNDER MAKEUP:**
• **Heavy oils** (makeup slides)
• **Too much product** (pilling)
• **Chemical SPF** + silicone primer conflict
• **Sticky/tacky products**

🧼 **MAKEUP REMOVAL PROTOCOL:**

**🌙 DOUBLE CLEANSE METHOD:**
1. **Oil cleanser/Micellar** - Remove makeup
2. **Gentle foam/cream** - Clean skin
3. **Follow normal** PM routine

**👁️ EYE MAKEUP REMOVAL:**
• **Gentle eye makeup remover**
• **Soak cotton pad** 10 seconds
• **Press and hold** don't rub
• **Remove mascara** downward strokes

💡 **MAKEUP-SKINCARE TIPS:**

**🎭 BASE MAKEUP CHOICES:**
• **Tinted moisturizer** for light coverage
• **BB/CC cream** with skincare benefits
• **Foundation + SPF** not always reliable (reapply issue)
• **Setting spray** dengan skincare ingredients

**🆘 MAKEUP EMERGENCIES:**
• **Pilling:** Too much product/wrong combination
• **Separation:** Incompatible primer + foundation
• **Oxidation:** Foundation turns orange (wrong shade/oxidizing)
• **Flashback:** SPF with zinc in photos

**🔄 TOUCH-UP FRIENDLY:**
• **Blotting papers** preserve base makeup
• **Powder SPF** for reapplication  
• **Setting mist** refresh without disturbing
• **Concealer pen** spot corrections

Daily makeup routine heavy atau natural? Foundation issues apa yang sering dialami? 💋`,
    category: 'basic',
    tags: ['lifestyle', 'makeup', 'primer', 'foundation', 'removal']
  }
];