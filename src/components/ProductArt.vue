<script setup lang="ts">
import type {Product} from '../data/catalogue';

defineProps<{product: Product}>();
</script>

<template>
    <svg class="art" viewBox="0 0 200 160" role="img" :aria-label="product.name" :style="{'--paint': product.color}">
        <ellipse cx="100" cy="146" rx="56" ry="6" class="shadow" />
        <g v-if="product.art === 'bulb'">
            <path class="paint" opacity=".55" d="M100 16c-26 0-44 19-44 43 0 19 12 28 20 40 4 6 5 11 5 16h38c0-5 1-10 5-16 8-12 20-21 20-40 0-24-18-43-44-43z" />
            <path class="wire" d="M90 114V74l-8-18 9 8 9-10 9 10 9-8-8 18v40" />
            <path class="metal" d="M82 116h36v18l-8 10H90l-8-10z" />
            <path class="line" d="M82 122h36M82 129h36" />
        </g>
        <g v-else-if="product.art === 'pendant'">
            <path class="line" d="M100 0v44" />
            <path class="metal" d="M92 40h16v16H92z" />
            <path class="paint" d="M88 54h24c30 6 46 28 48 56H40c2-28 18-50 48-56z" />
            <path class="shine" d="M84 64c-16 7-26 20-29 36" />
            <path class="glow" d="M66 110h68a34 16 0 0 1-68 0z" />
        </g>
        <g v-else-if="product.art === 'desk'">
            <path class="joint" d="M76 138 60 84l62-42" />
            <path class="metal" d="M42 136h68v10H42z" />
            <circle class="metal" cx="60" cy="84" r="7" />
            <path class="paint" d="m112 26 24 6 24 46-52 2-6-40z" />
            <path class="glow" d="m108 80 52-2c0 14-10 20-24 20s-26-6-28-18z" />
        </g>
        <g v-else-if="product.art === 'lantern'">
            <path class="line" d="M70 40c0-36 60-36 60 0" />
            <path class="paint" d="M68 34h64l8 16H60zM58 116h84v28H58z" />
            <path class="glow" d="M66 50h68v66H66z" />
            <path class="line" d="M66 50v66M134 50v66M66 83h68" />
            <circle class="metal" cx="100" cy="130" r="6" />
        </g>
        <g v-else-if="product.art === 'panel'">
            <path class="line" d="m76 120-12 26M128 120l14 26" />
            <path class="metal" d="M40 22h132l-14 104H26z" />
            <path class="paint" d="M45 28h120l-13 92H32z" />
            <path class="grid" d="M85 28 72 120M125 28l-13 92M41 58h120M36 90h120" />
        </g>
        <g v-else-if="product.art === 'battery'">
            <path class="line" d="M72 26V14h56v12" />
            <rect class="paint" x="44" y="26" width="112" height="118" rx="12" />
            <rect class="screen" x="58" y="40" width="84" height="36" rx="4" />
            <path class="led" d="M66 64V52M76 64V52M86 64V52M96 64V52" />
            <circle class="metal" cx="76" cy="106" r="15" />
            <circle class="metal" cx="124" cy="106" r="15" />
            <path class="line" d="M72 102v8M80 102v8M120 102v8M128 102v8" />
        </g>
        <g v-else-if="product.art === 'generator'">
            <rect class="frame" x="34" y="24" width="132" height="116" rx="12" />
            <path class="paint" d="M50 34h100v34H50z" />
            <path class="metal" d="M90 26h20v8H90z" />
            <path class="metal" d="M46 78h48v52H46z" />
            <path class="line" d="M54 88h32M54 98h32M54 108h32M54 118h32" />
            <rect class="screen" x="102" y="78" width="54" height="52" rx="3" />
            <circle class="metal" cx="116" cy="94" r="7" />
            <circle class="metal" cx="142" cy="94" r="7" />
            <path class="led" d="M110 118h38" />
        </g>
        <g v-else-if="product.art === 'socket'">
            <rect class="paint edge" x="22" y="38" width="156" height="92" rx="10" />
            <circle class="recess" cx="62" cy="84" r="28" />
            <circle class="recess" cx="138" cy="84" r="28" />
            <path class="hole" d="M52 84h.01M72 84h.01M128 84h.01M148 84h.01" />
        </g>
        <g v-else-if="product.art === 'switch'">
            <rect class="paint edge" x="52" y="26" width="96" height="112" rx="10" />
            <rect class="recess" x="72" y="46" width="56" height="72" rx="4" />
            <path class="lit" d="M75 49h50v32H75z" />
            <path class="line" d="M94 101h12" />
        </g>
        <g v-else-if="product.art === 'cable'">
            <circle class="coil" cx="100" cy="82" r="46" />
            <circle class="turn" cx="100" cy="82" r="56" />
            <circle class="turn" cx="100" cy="82" r="46" />
            <circle class="turn" cx="100" cy="82" r="36" />
            <path class="end" d="M138 124c14 14 26 12 38 8" />
            <path class="copper" d="m176 132 12-4" />
            <path class="tie" d="M100 14v26M100 124v26" />
        </g>
        <g v-else-if="product.art === 'drill'">
            <path class="metal" d="M20 52h28v8H20z" />
            <path class="screen" d="M46 42h26v28H46z" />
            <path class="paint" d="M70 32h78c12 0 18 10 18 22s-8 20-18 20h-14l10 44h-34L96 78H70z" />
            <path class="screen" d="M102 118h52v24h-52z" />
            <path class="metal" d="M92 80h10l4 18h-8z" />
            <path class="shine" d="M84 44h58" />
        </g>
        <g v-else>
            <rect class="paint" x="56" y="10" width="88" height="132" rx="12" />
            <rect class="screen" x="66" y="22" width="68" height="34" rx="4" />
            <text x="100" y="47" text-anchor="middle">230.4</text>
            <circle class="screen" cx="100" cy="90" r="24" />
            <path class="dial" d="m100 90 12-14" />
            <circle class="metal" cx="76" cy="128" r="6" />
            <circle class="metal" cx="100" cy="128" r="6" />
            <circle class="metal" cx="124" cy="128" r="6" />
        </g>
    </svg>
</template>

<style scoped>
.art {
    display: block;
    width: 100%;
    height: 100%;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.shadow {
    fill: rgb(0 0 0 / 8%);
}

.paint {
    fill: var(--paint);
}

.edge {
    stroke: rgb(0 0 0 / 18%);
}

.metal {
    fill: #b9bfc6;
}

.screen {
    fill: #23282f;
}

.glow {
    fill: #ffe7a3;
}

.recess {
    fill: rgb(0 0 0 / 10%);
}

.lit {
    fill: rgb(255 255 255 / 35%);
}

.line {
    stroke: #3a4048;
    stroke-width: 3;
}

.wire {
    stroke: #a35a00;
    stroke-width: 2;
}

.joint {
    stroke: var(--paint);
    stroke-width: 7;
}

.frame {
    stroke: #3a4048;
    stroke-width: 8;
}

.grid {
    stroke: rgb(255 255 255 / 45%);
    stroke-width: 2;
}

.shine {
    stroke: rgb(255 255 255 / 40%);
    stroke-width: 5;
}

.led {
    stroke: #6fe39a;
    stroke-width: 5;
}

.hole {
    stroke: #22262b;
    stroke-width: 9;
}

.coil {
    stroke: var(--paint);
    stroke-width: 32;
}

.turn {
    stroke: rgb(0 0 0 / 20%);
    stroke-width: 2;
}

.end {
    stroke: var(--paint);
    stroke-width: 9;
}

.copper {
    stroke: #c9783a;
    stroke-width: 5;
}

.tie {
    stroke: #23282f;
    stroke-width: 6;
}

.dial {
    stroke: #fff;
    stroke-width: 5;
}

text {
    font: 700 24px ui-monospace, monospace;
    fill: #6fe39a;
}
</style>
