import FilterSelect from "../FilterSelect";

export default function YearFilter({

    selectedYear,

    setSelectedYear,

    years

}) {

    return (

        <FilterSelect

            label="Year"

            value={selectedYear}

            onChange={setSelectedYear}

            options={years}

            placeholder="All Years"

        />

    );

}