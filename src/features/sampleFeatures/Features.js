import DefaultExcelExport from "../../components/ExcelExport/DefaultExcelExport";
import PageLayout from "../../components/pageLayout/PageLayout";
// import DefaultExcelExport from "../../components/ExcelExport/DefaultExcelExport";
import { useState } from "react";
const Features = () => {
    const [isExport, setIsExport] = useState(false);
    const exportData = [
        { "COMPANY NAME": "Company1", "CODE": "001", "MAIN AFFILIATE": "Main1", "CITY": "City1", "STATE": "State1", "STATUS": "Active", "TYPE": "Type1" },
        { "COMPANY NAME": "Company2", "CODE": "002", "MAIN AFFILIATE": "Main2", "CITY": "City2", "STATE": "State2", "STATUS": "Inactive", "TYPE": "Type2" },
        // Add more sample data as needed
    ]

    const handleExport = () => {
        setIsExport(true);
      };
    
      const handleExportFinish = () => {
        setIsExport(false);
      };

    return (
        <>
            <PageLayout>
                <h1> Features </h1>
                <button className="btn bg-primary" onClick={handleExport}>Export</button>
                <DefaultExcelExport isExport={isExport}
                    data={exportData}
                    exportFinish={handleExportFinish} />
            </PageLayout>
        </>
    )
}

export default Features;