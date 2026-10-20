<script lang="ts">
    export let groups;
</script>

<div class="list">
    {#each groups as group}
        <div class="group">
            <div class="group-title">{group.title}</div>
            {#each group.items as item}
                <div class="entry">
                    <a href={`${import.meta.env.BASE_URL}collections/${item.path}`}>
                        {item.title}
                    </a>
                </div>
            {/each}
        </div>
    {/each}
</div>

<style scoped>
    .list {
        display: flex;
        flex-direction: column;
        font-family: monospace;
    }

    .group {
        margin-bottom: 1.2rem;
    }

    .group-title {
        font-weight: bold;
        margin-bottom: 0.4rem;
    }

    a {
        color: var(--col);
        text-decoration: none;
    }

    a:hover {
        text-decoration: underline;
        opacity: 0.8;
    }

    .entry {
        margin-bottom: 0.4rem;
        margin-left: 1rem;
    }
</style>
