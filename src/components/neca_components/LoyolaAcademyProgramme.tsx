const LoyolaAcademyProgramme = () => {
    return (
        <div className="space-y-8 text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {/* Header Section */}
            <div className="border-b border-gray-200 pb-4 mb-4">
                <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3">
                    Program Overview
                </div>
                <h2 className="text-xl font-bold text-gray-900 leading-tight">
                    North East Connect Association (NECA) Sensitisation Programme at Loyola Academy, Alwal
                </h2>
                <h4 className="font-medium text-gray-500 mt-2">
                    Loyola Academy, Alwal — 11 November 2026
                </h4>
            </div>

            <p className="text-gray-600">
                The North East Connect Association (NECA) successfully organised a sensitisation
                programme at Loyola Academy, Alwal, on <b>11th November 2026</b>.
            </p>

            {/* Resource Person */}
            <div className="bg-green-50 p-5 rounded-xl border border-green-100 shadow-sm mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Resource Person</h3>
                <ul className="space-y-5">
                    <li className="flex items-start gap-3 text-left">
                        <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 shrink-0" />
                        <span>
                            <strong>Dr Gracious Temseng (Associate Professor, University of Hyderabad) —</strong>{" "}
                            Served as the resource person and delivered an informative talk on the
                            culture, traditions, and practices of North East India.
                        </span>
                    </li>
                </ul>
            </div>

            {/* Programme Aim */}
            <div className="space-y-4 mt-8">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                    <span className="w-8 h-1 bg-yellow-500 rounded-full"></span>
                    Programme Aim
                </h3>
                <p className="text-gray-700 text-left">
                    The programme aimed to sensitise students about the rich cultural diversity of the
                    North Eastern states and promote mutual understanding, awareness, and inclusiveness.
                </p>
            </div>

            {/* Acknowledgement Banner */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 md:p-8 rounded-2xl shadow-lg mt-6">
                <p className="text-white italic leading-relaxed">
                    We sincerely thank the management, faculty members, and students of Loyola Academy
                    for their cooperation and support in making the programme a success.
                </p>
            </div>

            {/* Footer Signature */}
            <div className="flex justify-end pt-10 mt-10 border-t border-gray-100">
                <div className="text-right flex items-center gap-4">
                    <div>
                        <p className="text-base font-bold text-gray-900 flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-gray-500 rounded-full"></span>
                            North East Connect Association (NECA)
                        </p>
                        <p className="text-sm text-gray-500">Hyderabad, Telangana</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoyolaAcademyProgramme;
