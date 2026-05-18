sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("project7.controller.View1", {
        onInit: function () {
            var oData = {
                Employees: [
                    {
                        empid: "1001",
                        name: "Ravi"
                    },
                    {
                        empid: "1002",
                        name: "Kumar"
                    },
                    {
                        empid: "1003",
                        name: "Anil"
                    }
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        }
    });
});