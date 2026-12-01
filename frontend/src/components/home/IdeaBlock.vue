<script setup>
    import { ref, computed, onMounted, onUnmounted } from 'vue';

    const phrases = [
        'Гармония форм',
        'Комфорт как искусство',
        'Красота вне времени'
    ];

    const slides = [
        ...phrases,
        ...phrases,
        ...phrases
    ];

    const currentIndex = ref(4);
    const isAnimating = ref(false);
    const transitionEnabled = ref(true);

    let intervalId = null;
    let frameId = null;

    const activeIndex = computed(() => {
        return currentIndex.value % phrases.length;
    });

    function move(direction) {
        if (isAnimating.value) return;

        isAnimating.value = true;
        currentIndex.value += direction;
    }

    function nextPhrase() {
        move(1);
    }

    function selectPhrase(index) {
        if (index === activeIndex.value) return;

        const nextIndex =
            (activeIndex.value + 1) % phrases.length;

        move(index === nextIndex ? 1 : -1);
    }

    function finishTransition(event) {
        if (
            event.target !== event.currentTarget ||
            event.propertyName !== 'transform'
        ) return;

        if (
            currentIndex.value < phrases.length ||
            currentIndex.value >= phrases.length * 2
        ) {
            transitionEnabled.value = false;

            currentIndex.value =
                phrases.length + activeIndex.value;

            frameId = requestAnimationFrame(() => {
                frameId = requestAnimationFrame(() => {
                    transitionEnabled.value = true;
                    isAnimating.value = false;
                });
            });
        } else {
            isAnimating.value = false;
        }
    }

    onMounted(() => {
        intervalId = setInterval(nextPhrase, 5000);
    });

    onUnmounted(() => {
        clearInterval(intervalId);
        cancelAnimationFrame(frameId);
    });
</script>
<template>
    <section id="philosophy" class="philosophy">
        <div class="wrap">
            <div class="heading">
                <span class="line"></span>
                <h2 class="title">НАША ФИЛОСОФИЯ</h2>
                <span class="line"></span>
            </div>
            <div class="content">
                <div class="viewport">
                    <div class="track" :class="{ 'no-transition': !transitionEnabled }" :style="{ '--current-index': currentIndex }" @transitionend="finishTransition">
                        <div v-for="(phrase, index) in slides" :key="index" class="item" :class="{center: index === currentIndex}">
                            <p class="text">{{ phrase }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="controls">
                <button v-for="(phrase, index) in phrases" :key="phrase" type="button" class="dot" :class="{ active: activeIndex === index }" @click="selectPhrase(index)"></button>
            </div>
        </div>
    </section>
</template>