import Avatar from "@/components/Avatar";
import BackButton from "@/components/BackButton";
import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const NewConversationModal = () => {
  const { isGroup } = useLocalSearchParams();
  const isGroupMode = isGroup === "1";
  const router = useRouter();
  const [groupAvatar, setGroupAvatar] = useState<{ uri: string | null }>({
    uri: null,
  });

  const onPickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      // allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    console.log(result);

    if (!result.canceled) {
      setGroupAvatar(result.assets[0]);
    }
  };

  const contacts = [
    {
      id: "1",
      name: "Aarav Sharma",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: "2",
      name: "Priya Verma",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      id: "3",
      name: "Rohan Mehta",
      avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    },
    {
      id: "4",
      name: "Ananya Singh",
      avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: "5",
      name: "Kunal Patel",
      avatar: "https://randomuser.me/api/portraits/men/54.jpg",
    },
    {
      id: "6",
      name: "Neha Kapoor",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: "7",
      name: "Vikram Malhotra",
      avatar: "https://randomuser.me/api/portraits/men/21.jpg",
    },
    {
      id: "8",
      name: "Sneha Iyer",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    {
      id: "9",
      name: "Aditya Rao",
      avatar: "https://randomuser.me/api/portraits/men/90.jpg",
    },
    {
      id: "10",
      name: "Pooja Nair",
      avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    },
  ];

  return (
    <ScreenWrapper isModal={true}>
      <View style={styles.container}>
        <Header
          title={isGroup ? "New Group" : "Select User"}
          leftIcon={<BackButton color={colors.black} />}
        />
        {isGroup && (
          <View style={styles.groupInfoContainer}>
            <View style={styles.avatarContainer}>
              <TouchableOpacity onPress={onPickImage}>
                <Avatar
                  uri={groupAvatar?.uri || null}
                  isGroup={true}
                  size={100}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.groupNameContainer}></View>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};

export default NewConversationModal;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacingX._15,
    flex: 1,
  },
  groupInfoContainer: {
    alignItems: "center",
    marginTop: spacingY._10,
  },
  avatarContainer: {
    marginBottom: spacingY._10,
  },
  groupNameContainer: {
    width: "100%",
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._10,
    paddingVertical: spacingY._5,
  },
  selectedContact: {
    backgroundColor: colors.neutral100,
    borderRadius: radius._15,
  },
  contactList: {
    gap: spacingY._12,
    marginTop: spacingY._10,
    paddingTop: spacingY._10,
    paddingBottom: spacingY._20,
  },
  selectionIndicator: {
    marginLeft: "auto",
    marginRight: spacingX._10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  checked: {
    backgroundColor: colors.primary,
  },
  createGroupButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacingX._15,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral200,
  },
});
