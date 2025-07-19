import React from "react";
import { useParams } from "react-router-dom";
import FilterNav from "../../FilterNav";
import Results from "./results";
import "./style.scss";

const SearchResultsPage: React.FC = () => {
  const { query } = useParams();

  return (
    <div className="search-page">
      <FilterNav baseURL={`/app/search/${query}/`} />
      <div style={{ padding: "1.5em" }}>
        <Results />
      </div>
      {/* <button style={{ visibility: "hidden" }} ref={ref}></button> */}
      {/* IsEmpty(data?.pages[0]) */}
    </div>
  );
};

export default SearchResultsPage;
