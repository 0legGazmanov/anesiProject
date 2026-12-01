<script setup>
    import { ref, computed, watch } from 'vue';

    const props = defineProps({
        images: {
            type: Array,
            default: () => []
        },
        title: {
            type: String,
            default: ''
        }
    });

    const currentIndex = ref(0);

    const photos = computed(() =>
        (props.images ?? []).filter(
            image => typeof image === 'string' && image.trim()
        )
    );

    const currentImage = computed(() =>
        photos.value[currentIndex.value]
    );

    watch(photos, () => {
        currentIndex.value = 0;
    });

    function nextImage() {
        if (!photos.value.length) return;
        currentIndex.value = (currentIndex.value + 1) % photos.value.length;
    }

    function prevImage() {
        if (!photos.value.length) return;
        currentIndex.value = (currentIndex.value - 1 + photos.value.length) % photos.value.length;
    }
</script>

<template>
    <div class="product-images">
        <div class="sad-image">
            <img v-if="currentImage" :src="currentImage" :alt="title" class="main-image">
            <span v-else>IMAGE PLACEHOLDER</span>
            <template v-if="photos.length > 1">
                <button type="button" class="image-arrow prev" aria-label="Предыдущая фотография" @click="prevImage">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button type="button" class="image-arrow next" aria-label="Следующая фотография" @click="nextImage">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </template>
        </div>
        <div v-if="photos.length > 1" class="thumbnails">
            <button v-for="(image, index) in photos" :key="index" type="button" class="thumbnail" :class="{ active: currentIndex === index }" :aria-label="`Фотография ${index + 1}`" :aria-pressed="currentIndex === index" @click="currentIndex = index">
                <img :src="image" :alt="`${title} — ${index + 1}`">
            </button>
        </div>
    </div>
</template>