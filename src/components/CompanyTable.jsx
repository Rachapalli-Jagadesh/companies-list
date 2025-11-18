import { useCompanies } from "../contexts/CompaniesContext";
import Loading from "./Loading";

export default function CompanyTable() {
    const { companies, loading, error, page, itemsPerPage } = useCompanies();

    if (loading) return <Loading />;
    if (error) return <p className="text-red-600">Failed to load companies.</p>;

    const startIndex = (page - 1) * itemsPerPage;
    const data = companies.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="mt-6 overflow-x-auto w-full bg-white rounded-xl shadow-lg border border-gray-200">
            <table className="w-full text-left rounded-xl overflow-hidden">
                <thead className="bg-gray-600 text-white">
                    <tr>
                        <th className="p-4 font-semibold tracking-wide">Name</th>
                        <th className="p-4 font-semibold tracking-wide">Location</th>
                        <th className="p-4 font-semibold tracking-wide">Industry</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((c, index) => (
                        <tr
                            key={c.id}
                            className={`transition hover:bg-blue-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                }`}
                        >
                            <td className="p-4 border-b border-gray-200">{c.name}</td>
                            <td className="p-4 border-b border-gray-200">{c.location}</td>
                            <td className="p-4 border-b border-gray-200">{c.industry}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
