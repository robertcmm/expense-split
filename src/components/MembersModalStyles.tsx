import { StyleSheet } from "react-native";


export const styles = StyleSheet.create ({
    backdrop: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    popup: {
        width: "85%",
        padding: 24,
        borderRadius: 12,
        backgroundColor: "#eae2b7",
        gap: 16,
        borderWidth: 5,
        borderColor: "#003049"
    },
    membersPopup: {
        height: "75%",
        maxHeight: "85%",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    memberList: {
        flex: 1,
        borderWidth: 4,
        borderRadius: 12,
        borderColor: "#f77f00",
        backgroundColor: "#fcbf49",
        padding: 10,
    },
    memberRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#d62828",
    },
    tableHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        // paddingVertical: 10,
        borderBottomWidth: 2,
        borderBottomColor: "#f77f00",
    },
    tableHeaderText: {
        fontWeight: "bold",
        fontSize: 16,
        color: "#003049",   
    },
    tableText: {
        fontWeight: "500",
        fontSize: 15,
        color: "#003049"

    },
    phantomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 5,
        borderBottomWidth: 1,
        borderColor: "#aaa",
        // borderStyle: "dashed",
    },
    phantomInput: {
        width: "100%",
        // borderWidth: 1,
        // borderStyle: "dashed",
        // borderColor: "#aaa",
        // paddingHorizontal: 10,
        paddingVertical: 10,
        paddingHorizontal: 3,
        color: "#999",
    },
    price: {
        textAlign: "right",
    },
    textHeader: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#d62828",
    },
    closeButton: {
        paddingHorizontal: 10,
    }
});