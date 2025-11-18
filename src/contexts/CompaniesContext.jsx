import { createContext, useContext, useEffect, useState } from "react";
import { fetchCompanies } from "../api/companiesApi";


const CompaniesContext = createContext();


export const CompaniesProvider = ({ children }) => {
    const [companies, setCompanies] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const [filters, setFilters] = useState({ search: "", location: "", industry: "" });
    const [page, setPage] = useState(1);
    const itemsPerPage = 3;


    useEffect(() => {
        fetchCompanies()
            .then((data) => {
                setCompanies(data);
                setFiltered(data);
                setLoading(false);
            })
            .catch(() => setError(true));
    }, []);


    useEffect(() => {
        let result = companies;


        if (filters.search)
            result = result.filter((c) => c.name.toLowerCase().includes(filters.search.toLowerCase()));


        if (filters.location)
            result = result.filter((c) => c.location === filters.location);


        if (filters.industry)
            result = result.filter((c) => c.industry === filters.industry);


        setFiltered(result);
        setPage(1);
    }, [filters]);


    return (
        <CompaniesContext.Provider value={{
            companies: filtered,
            loading,
            error,
            page,
            setPage,
            itemsPerPage,
            setFilters,
        }}>
            {children}
        </CompaniesContext.Provider>
    );
};


export const useCompanies = () => useContext(CompaniesContext);