"use client";

import { useState } from "react";
import { Search } from "lucide-react";
 
export default function SearchBar() {
	const [searchText, setSearchText] = useState("");

	return (
		<label>
			<Search size={18} />
			<input
				type="search"
				value={searchText}
				onChange={(event) => setSearchText(event.target.value)}
				placeholder="Search"
			/>
		</label>
	);
}