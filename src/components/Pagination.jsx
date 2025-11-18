import { useCompanies } from "../contexts/CompaniesContext";

export default function Pagination() {
    const { companies, page, setPage, itemsPerPage } = useCompanies();

    const totalPages = Math.ceil(companies.length / itemsPerPage);

    return (
        <div className="flex justify-center items-center gap-6 mt-8">

           
            <button
                onClick={() => page > 1 && setPage(page - 1)}
                disabled={page === 1}
                className="px-5 py-2 rounded-lg border border-gray-300 bg-white shadow-sm 
                   hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Prev
            </button>

            {/* Page Indicator */}
            <span className="text-gray-700 font-medium text-lg">
                {page} <span className="text-gray-500">/</span> {totalPages}
            </span>

            {/* Next Button */}
            <button
                onClick={() => page < totalPages && setPage(page + 1)}
                disabled={page === totalPages}
                className="px-5 py-2 rounded-lg border border-gray-300 bg-white shadow-sm 
                   hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Next
            </button>

        </div>
    );
}
