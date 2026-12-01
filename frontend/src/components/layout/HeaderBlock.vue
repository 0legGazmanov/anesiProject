<script setup>
    import { ref, watch } from 'vue';
    import { RouterLink, useRouter, useRoute } from 'vue-router';
    import { useAuthStore } from '@/stores/auth';
    import ButtonBase from '@/components/ui/ButtonBase.vue';

    const authStore = useAuthStore();
    const router = useRouter();
    const route = useRoute();

    const menuOpen = ref(false);

    function logout() {
        menuOpen.value = false;
        authStore.logout();
        router.push('/');
    }

    watch(() => route.fullPath, () => {
        menuOpen.value = false;
    });
</script>

<template>
    <header class="header">
        <div class="wrap">
            <RouterLink to="/" class="brand">
                <span class="logo">άνεση</span>
                <span class="brand-divider"></span>
                <span class="brand-description">Furniture Atelier</span>
            </RouterLink>
            <button type="button" class="menu-toggle" :aria-expanded="menuOpen" aria-label="Toggle navigation" @click="menuOpen = !menuOpen">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <nav class="menu" :class="{ open: menuOpen }">
                <RouterLink to="/catalog">Catalog</RouterLink>
                <RouterLink to="/gallery">Gallery</RouterLink>
                <RouterLink to="/decor">Decor</RouterLink>
                <RouterLink to="/atelier">Atelier</RouterLink>
            </nav>
            <div class="actions" :class="{ open: menuOpen }">
                <RouterLink v-if="authStore.isAuthenticated" to="/basket" class="basket-link">
                    Basket
                </RouterLink>
                <RouterLink v-if="!authStore.isAuthenticated" to="/login" class="login-link">
                    Log in
                </RouterLink>
                <template v-else>
                    <RouterLink to="/account" class="account-link">
                        Account
                    </RouterLink>
                    <RouterLink v-if="authStore.isAdmin" to="/admin" class="admin-link">
                        Admin
                    </RouterLink>
                    <ButtonBase variant="outline" size="sm" @click="logout">
                        Log out
                    </ButtonBase>
                </template>
            </div>
        </div>
    </header>
</template>
