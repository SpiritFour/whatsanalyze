<template>
  <!-- A comparison as a real table: tools across, questions down, our column
       first and highlighted. On a phone the five columns don't fit, so each
       question becomes a card and every answer carries its tool's name
       (data-label), rather than a stack of answers nobody can place. -->
  <div class="compare-table">
    <table>
      <caption v-if="caption" class="compare-table__caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <td class="compare-table__corner"></td>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :class="{ 'compare-table__us': column.us }"
          >
            {{ column.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.key">
          <th scope="row">{{ row.label }}</th>
          <td
            v-for="column in columns"
            :key="column.key"
            :data-label="column.name"
            :class="{ 'compare-table__us': column.us }"
          >
            <span class="compare-table__answer">
              <v-icon
                v-if="row.cells[column.key].mark"
                size="18"
                :class="[
                  'compare-table__mark',
                  `compare-table__mark--${row.cells[column.key].mark}`,
                ]"
                aria-hidden="true"
                >{{ ICONS[row.cells[column.key].mark] }}</v-icon
              >
              <span>{{ row.cells[column.key].text }}</span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
const ICONS = {
  yes: "mdi-check-circle-outline",
  no: "mdi-close-circle-outline",
};

export default {
  name: "CompareTable",
  props: {
    caption: { type: String, default: "" },
    // [{ key, name, us? }]: `us` marks the WhatsAnalyze column.
    columns: { type: Array, required: true },
    // [{ key, label, cells: { [columnKey]: { text, mark? } } }], where mark
    // is "yes" or "no". The mark only repeats what the text says,
    // so screen readers skip it.
    rows: { type: Array, required: true },
  },
  setup() {
    return { ICONS };
  },
};
</script>

<style lang="scss" scoped>
.compare-table {
  margin-top: 2rem;
  text-align: start;

  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
  }

  th,
  td {
    padding: 0.85rem 0.75rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    vertical-align: top;
    font-size: 0.95rem;
    line-height: 1.45;
    // Browsers centre <th>; everything here reads from the start of the
    // line, the right in Hebrew.
    text-align: start;
    overflow-wrap: break-word;
  }

  thead th {
    font-weight: 700;
    vertical-align: bottom;
  }

  tbody th {
    font-weight: 600;
  }

  td:not(.compare-table__us) {
    color: rgba(29, 29, 31, 0.72);
  }
}

.compare-table__caption {
  caption-side: bottom;
  padding-top: 1rem;
  font-size: 0.85rem;
  opacity: 0.7;
  text-align: start;
}

// With a fixed layout the first row sets the widths: a narrow column for the
// questions, a wider one for ours, whose answers are the longest.
.compare-table__corner {
  width: 15%;
  border-bottom-color: transparent;
}

thead th.compare-table__us {
  width: 21%;
}

// Our column reads as one highlighted card running down the table, as on
// the What Brandon Thinks page.
.compare-table__us {
  background: rgba(33, 166, 141, 0.08);
  color: $c-blue-accent-dark;
  font-weight: 600;
}

thead .compare-table__us {
  border-radius: 14px 14px 0 0;
}

tbody tr:last-child .compare-table__us {
  border-radius: 0 0 14px 14px;
}

.compare-table__answer {
  display: flex;
  gap: 0.4rem;
  align-items: flex-start;

  // Without this a long word can't wrap inside the flex row and runs out of
  // its cell.
  > span {
    min-width: 0;
  }
}

// German compounds ("KI-Zusammenfassungen") are wider than a column; German
// readers expect them hyphenated. Elsewhere hyphens only cut short words.
:lang(de) .compare-table__answer {
  hyphens: auto;
}

.compare-table__mark {
  flex: none;
  margin-top: 0.1em;

  &--yes {
    color: $c-blue-accent-dark;
  }

  &--no {
    color: #b3261e;
  }
}

// Phone: one card per question. The column headings can't be seen, so each
// answer is labelled with its tool, and the label sits in a column of its own
// so a long answer wraps beside it instead of underneath. Grid and logical
// properties keep it right in Hebrew, where the label is on the right.
@media (max-width: 760px) {
  .compare-table {
    table,
    tbody,
    tr,
    th,
    td {
      display: block;
      width: auto;
    }

    thead {
      // Hidden for the eye only: screen readers still get the table's
      // column headings.
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    tbody tr {
      margin-bottom: 1rem;
      border-radius: 16px;
      background: var(--landing-card-bg, #fff);
      box-shadow: var(--landing-card-shadow, none);
      overflow: hidden;
    }

    tbody th {
      width: auto;
      padding: 0.9rem 1rem 0.6rem;
      font-size: 1.05rem;
      border-bottom: none;
    }

    td {
      display: grid;
      grid-template-columns: minmax(6.5rem, 36%) minmax(0, 1fr);
      gap: 0.75rem;
      padding: 0.7rem 1rem;
      border-bottom: none;
      border-top: 1px solid rgba(0, 0, 0, 0.06);

      &::before {
        content: attr(data-label);
        font-weight: 600;
        color: #1d1d1f;
      }
    }

    .compare-table__us,
    tbody tr:last-child .compare-table__us {
      border-radius: 0;
    }
  }
}
</style>
