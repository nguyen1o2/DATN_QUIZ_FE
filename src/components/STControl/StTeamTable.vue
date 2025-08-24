<style lang="scss">
.search-base {
  position: absolute;
  top: -55px;
  width: 300px;
}
.search-base-select {
  position: absolute;
  top: -55px;
  width: 200px;
  left: 310px;
}

.q-table__card {
  max-height: calc(100vh - 200px);
}

.my-sticky-header-table {
  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th {
    /* bg color is important for th; just specify one */
    background-color: white;
    z-index: 2;
  }

  thead tr th {
    position: sticky;
    z-index: 1;
  }
  thead tr:first-child th {
    top: 0;
  }

  /* this is when the loading indicator appears */
  &.q-table--loading thead tr:last-child th
    /* height of all previous header rows */ {
    top: 48px;
  }
}
</style>
<template>
  <div style="position: relative">
    <template v-if="optionFilter.length && !disableSearch">
      <q-input
        v-show="fieldSearch.length"
        class="search-base"
        @input="searchTable"
        v-model="searchString"
        dense
        outlined
        :placeholder="holderSearch"
      ></q-input>
      <st-team-select
        class="search-base-select"
        :options="optionFilter"
        v-model="fieldFilted"
      ></st-team-select>
    </template>
    <q-table
      :pagination="initialPagination"
      v-bind="$attrs"
      v-on="$listeners"
      class="my-sticky-header-table"
    >
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"
        ><slot :name="slot" v-bind="scope"
      /></template>
    </q-table>
  </div>
</template>

<script lang="ts">
import CommonFunction from "src/common/functions/CommonFunction";
import ColumnType from "src/model/dictionary/ColumsType";
import { Vue, Component, Prop } from "vue-property-decorator";
@Component
export default class StTeamTable extends Vue {
  @Prop({ type: Number, default: 10 }) rowPerPage!: number;
  @Prop({ type: Boolean, default: false }) disableSearch!: boolean;
  @Prop({ type: String, default: "Nhập từ khóa để tìm kiếm..." })
  holderSearch!: string;

  @Prop({ type: Array, default: () => ["name", "code", "codeSession"] })
  fieldSearch!: string[];

  private inheritAttrs = false;
  private dataTable: Array<any> = CommonFunction.removeReferenceObject(
    this.$attrs.data
  );

  private searchString = "";
  private fieldFilted: ColumnType | null = null;
  private initialPagination = {
    page: 1,
    rowsPerPage: this.rowPerPage,
    // rowsNumber: xx if getting data from a server
  };

  get optionFilter() {
    let columnTable = this.$attrs.columns as unknown as Array<ColumnType>;
    columnTable = columnTable.filter((item) => {
      return this.fieldSearch.includes(item.name);
    });
    if (columnTable && columnTable.length) this.fieldFilted = columnTable[0];
    return columnTable;
  }

  /**
   * Mô tả : Thực hiện tìm kiếm bản ghi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:49 14/08/2025
   */
  searchTable(val: string) {
    debugger
    val = val.trim();
    if (this.dataTable.length === 0) {
      this.dataTable = this.$attrs.data as unknown as any[];
    }

    if (val === "") {
      this.$attrs.data = this.dataTable as unknown as string;
      return;
    }
    this.$attrs.data = this.dataTable.filter((item: Record<string, string>) => {
      if (this.fieldFilted && this.fieldFilted.name) {
        const value: string = item[this.fieldFilted.name];
        if (value && value.toString().length) {
          return value
            .toString()
            .removeAccents()
            .toLowerCase()
            .includes(val.toString().toLowerCase().removeAccents());
        }
      }
      return false;
    }) as unknown as string;
  }
}
</script>
