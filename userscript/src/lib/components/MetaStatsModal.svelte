<script lang="ts">
  import { getMetaStats, resetAllStats, type MetaStatEntry } from '../utils/metaStats';
  import CountryFlag from './CountryFlag.svelte';

  interface Props {
    onClose: () => void;
  }

  let { onClose }: Props = $props();

  type Row = MetaStatEntry & { metaId: string; accuracy: number; total: number };

  function loadRows(): Row[] {
    const stats = getMetaStats();
    return Object.entries(stats)
      .map(([metaId, entry]) => {
        const total = entry.correct + entry.incorrect;
        return { ...entry, metaId, total, accuracy: total === 0 ? 0 : entry.correct / total };
      })
      .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
  }

  let rows: Row[] = $state(loadRows());
  let showConfirmReset = $state(false);

  function handleReset() {
    resetAllStats();
    rows = loadRows();
    showConfirmReset = false;
  }
</script>

<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="metaStatsModalTitle">
  <div class="modal">
    <div class="modal-header">
      <h2 id="metaStatsModalTitle">My Meta Stats</h2>
      <button class="icon-close-btn" onclick={onClose} aria-label="Close">×</button>
    </div>
    {#if rows.length === 0}
      <p>
        No stats recorded yet. Use the "Knew it" / "Missed it" buttons after a round to start
        tracking your progress on each meta.
      </p>
    {:else}
      <p class="hint">Sorted by weakest first, so you know what to focus on.</p>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Meta</th>
              <th>Correct</th>
              <th>Missed</th>
              <th>Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {#each rows as row (row.metaId)}
              <tr>
                <td>
                  <CountryFlag countryName={row.country} />
                  {row.metaName}
                </td>
                <td>{row.correct}</td>
                <td>{row.incorrect}</td>
                <td>{Math.round(row.accuracy * 100)}%</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}

    <div class="modal-actions">
      {#if showConfirmReset}
        <span class="confirm-text">Clear all stats?</span>
        <button class="modal-button modal-button-clear" onclick={handleReset}>Yes, clear</button>
        <button class="modal-button modal-button-cancel" onclick={() => (showConfirmReset = false)}
          >Cancel</button>
      {:else}
        <button
          class="modal-button modal-button-clear"
          onclick={() => (showConfirmReset = true)}
          disabled={rows.length === 0}>
          Reset Stats
        </button>
      {/if}
      <button class="modal-button modal-button-cancel" onclick={onClose}>Close</button>
    </div>
  </div>
</div>

<style>
  /* fully self-styled - keeps this component independent of App.svelte's scoped styles */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(30, 30, 30, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal {
    background: var(--ds-color-purple-100, #1c1836);
    padding: 15px 25px;
    border-radius: 8px;
    width: 90%;
    max-width: 500px;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    color: #d3d3d3;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .modal-header h2 {
    margin: 0;
    color: #fff;
    font-size: 1.2rem;
  }

  .icon-close-btn {
    background: none;
    border: none;
    color: #d3d3d3;
    font-size: 22px;
    line-height: 1;
    cursor: pointer;
    padding: 0 4px;
  }

  .hint {
    font-size: 13px;
    margin: 6px 0 10px;
  }

  .table-wrapper {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  th,
  td {
    text-align: left;
    padding: 4px 8px;
    border-bottom: 1px solid #3a3a5a;
  }

  th {
    color: #fff;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
    margin-top: 15px;
  }

  .confirm-text {
    margin-right: auto;
    font-size: 13px;
  }

  .modal-button {
    padding: 6px 14px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    font-size: 13px;
  }

  .modal-button-clear {
    background-color: #c62828;
    color: white;
  }

  .modal-button-clear:hover:not(:disabled) {
    background-color: #8e0000;
  }

  .modal-button-clear:disabled {
    background-color: #555;
    cursor: not-allowed;
  }

  .modal-button-cancel {
    background-color: #6c757d;
    color: white;
  }

  .modal-button-cancel:hover {
    background-color: #5a6268;
  }
</style>
