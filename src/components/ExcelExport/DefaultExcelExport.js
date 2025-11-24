import * as React from 'react';
import {
    ExcelExport,
    ExcelExportColumn, 
} from '@progress/kendo-react-excel-export';
// import { cellExcel } from 'components/Reports/_utils/stylesExcel';


class DefaultExcelExport extends React.Component {
    _exporterSheet1;
    
   componentDidUpdate(prevProps) {
        if(this.props.isExport && !prevProps.isExport) {
            const exporterSheet1 = this._exporterSheet1.workbookOptions();
            this._exporterSheet1.save(exporterSheet1);
            this.props.exportFinish();
        }
    }

    render() {
        let data = this.props.data ? this.props.data : [];
        return (
            <div>
                <ExcelExport
                    data={data}
                    fileName={"Affiliates_" + new Date().toUTCString() + ".xlsx"}
                    ref={(exporter) => { this._exporterSheet1 = exporter; }}
                >
                    <ExcelExportColumn field="COMPANY NAME"
                        // cellOptions={cellExcel.cellOptionsText} 
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="CODE"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="MAIN AFFILIATE"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="CITY"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="STATE"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="STATUS"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                    <ExcelExportColumn field="TYPE"
                        // cellOptions={cellExcel.cellOptionsText}
                        // headerCellOptions={cellExcel.headerCellOptionsText}
                        />
                </ExcelExport>
            </div>
        );
    }
}

export default DefaultExcelExport;