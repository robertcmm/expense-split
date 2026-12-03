import { useEffect, useState } from "react";
import {
    Button,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import type { Member, Item } from "../models/model";
import { styles } from "./MembersModalStyles";
import MemberDetails from "./MemberDetails";
import Close from "../../assets/icons/close-square.svg";


type Props = {
    visible: boolean;
    members: Member[];
    items: Item[];
    onClose: () => void;
    onSave: (name: string, spent: string) => void;
    computeBalance: (member: Member) => number;
};

export default function MembersModal ({
    visible,
    members,
    items,
    onClose,
    onSave,
    computeBalance,
}: Props){

    const [newMemberName, setNewMemberName] = useState("");
    const [newMemberSpent, setNewMemberSpent] = useState("");

    const [memberDetailsVisible, setMemberDetailsVisible] = useState(false);
    
    const [selectedMember, setSelectedMember] = useState<Member | null>(null);

    const handleAddMember = () => {
        onSave (
            newMemberName,
            newMemberSpent
        )
        setNewMemberName("");
        setNewMemberSpent("");
    }
    

    

    return (
        <Modal
                  visible={visible}
                  transparent
                  animationType="fade"
                  onRequestClose={onClose}
                >
                  <View style={styles.backdrop}>
                    <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
                    <View style={[styles.popup, styles.membersPopup]}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.textHeader}>Members</Text>
                            <Pressable
                                onPress={onClose}
                                accessibilityRole="Close"
                                accessibilityLabel="Close"
                            >
                                {/* <Text style={styles.membersButton} onPress={() => setMembersModalVisible(true)}>
                                Members
                                </Text> */}
                                {/* <Svg width={28} height={28} viewBox="0 0 24 24">
                                <Path
                                    d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                                    fill="none"
                                    stroke="#eae2b7"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                </Svg> */}
                                <Close width={25} height={25} style={styles.closeButton} />
                            </Pressable>
                        </View>
                        
                        <ScrollView
                            style={styles.memberList}
                            keyboardShouldPersistTaps="handled"
                        >
                            <View style={styles.tableHeader}>
                                <Text style={styles.tableHeaderText}>Name</Text>
                                <Text style={styles.tableHeaderText}>Spent</Text>
                            </View>
                            {members.map((member) => (
                                <Pressable
                                    key={member.id}
                                    onPress={() => {
                                        setSelectedMember(member)
                                        setMemberDetailsVisible(true);
                                    }}
                                >
                                    <View style={styles.memberRow}>
                                        <Text style={styles.tableText}>{member.name}</Text>
                                        <Text style={styles.tableText}>{member.spent}</Text>
                                    </View>
                                </Pressable>
                            ))}
            
                            <View style={styles.phantomRow}>
                                <TextInput
                                value={newMemberName}
                                onChangeText={setNewMemberName}
                                onSubmitEditing={handleAddMember}
                                returnKeyType="done"
                                placeholder="Who?"
                                style={styles.phantomInput}
                                />
                            </View>
                            <MemberDetails
                                visible={memberDetailsVisible}
                                member={selectedMember}
                                items={items}
                                onClose={() => {
                                    // setSelectedMember(null)
                                    setMemberDetailsVisible(false)
                                }}
                                computeBalance={computeBalance}
                            />
                          
                        {/* )} */}
                      </ScrollView>
                    </View>
                  </View>
                </Modal>
    )

};