sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("project7.controller.View1", {

        onInit: function () {

            var oData = {
                Employees: [
                    { empid: "1001", name: "Ravi" },
                    { empid: "1002", name: "Kumar" },
                    { empid: "1003", name: "Anil" }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onGoPress: function () {
            var empid = this.getView().byId("_IDGenInput1").getValue();

            var aFilters = [];
            if (empid) {
                aFilters.push(
                    new Filter("empid", FilterOperator.EQ, empid)
                );
            }
            this.byId("_IDGenTable1")
                .getBinding("items")
                .filter(aFilters);
        }

    });

});