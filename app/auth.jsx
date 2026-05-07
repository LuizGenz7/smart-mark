import { View, Text, Pressable, Alert, FlatList } from "react-native";
import React, { useState, useMemo, useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomInput from "@/components/CustomInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import PrimaryButton from "@/components/PrimaryButton";
import useAuth, { useGoogleAuth } from "@/stores/auth";
import { validate } from "@/utils/formValidate";

import debounce from "lodash.debounce";
import useTheme from "@/stores/theme";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import useModal from "@/stores/modal";

const Auth = () => {
  const isDark = useTheme((s) => s.isDark);
  const [isLogin, setIsLogin] = useState(true);
  const [showReset, setShowReset] = useState(false);
  const [resetSent, setMsg] = useState(false);
  const {
    login,
    loading,
    signup,
    setError,
    error,
    clearError,
    getSchoolClasses,
    resetPass,
  } = useAuth();

  const [classes, setClasses] = useState([]);
  const [open, setOpen] = useState(false);
  const [loadingClasses, setLoading] = useState(false);

  const handleReset = async () => {
    setMsg(false)
    if (!form.email) {
      setError("Enter Email");
      return;
    }

    await resetPass(form.email);
    setMsg(true);
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    pass: "",
    sch: "",
    classId: "",
    signupCode: "",
  });

  // ✅ REFS
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passRef = useRef(null);
  const schRef = useRef(null);
  const classRef = useRef(null);
  const codeRef = useRef(null);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  useEffect(() => {
    clearError();
  }, [isLogin]);

  const lastRequestKey = "last_req";

  const debouncedSchool = useMemo(() => {
    return debounce(async (value) => {
      if (!value || value.length <= 5) return;

      // ✅ NEW: track last fetched school
      const lastRequestedSchool = await AsyncStorage.getItem(lastRequestKey);
      const pharsed = JSON.parse(lastRequestedSchool);

      // 🚫 prevent duplicate request
      if (value === pharsed?.search) {
        setClasses(pharsed?.data);
        setOpen(true);
        return;
      }

      try {
        setLoading(true);

        const res = await getSchoolClasses(value);
        const cacheData = {
          search: value,
          data: res,
        };

        await AsyncStorage.setItem(lastRequestKey, JSON.stringify(cacheData));
        setClasses(res);
        setOpen(true);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    }, 800);
  }, []);

  useEffect(() => {
    return () => {
      debouncedSchool.cancel();
    };
  }, [debouncedSchool]);

  async function submit() {
    clearError();
    const validationError = validate({ form, isLogin });

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (isLogin) {
        await login(form.email, form.pass);
      } else {
        await signup(
          form.name,
          form.email,
          form.pass,
          form.sch,
          form.classId,
          form.signupCode,
        );
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  }

  return (
    <SafeAreaView
      className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={20}
      >
        <View className="flex-1 items-center justify-center px-4 gap-6">
          <View className="items-center">
            <Text className="text-3xl font-bold text-orange-500">
              SmartMark
            </Text>
            <Text className="text-xs tracking-widest text-slate-400">
              Marking Made Better
            </Text>
          </View>

          <Text className="text-slate-500 tracking-widest text-xs font-semibold">
            {isLogin ? "Login" : "Create Account"}
          </Text>

          <View className="gap-4 w-full">
            {!isLogin && (
              <CustomInput
                ref={nameRef}
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
                value={form.name}
                onChangeText={(value) => update("name", value)}
                placeholder="Full name"
                leftIcon
                iconName="person-outline"
              />
            )}

            <CustomInput
              ref={emailRef}
              returnKeyType="next"
              keyboardType="email-address"
              onSubmitEditing={() => passRef.current?.focus()}
              value={form.email}
              onChangeText={(value) => update("email", value)}
              placeholder="Email"
              leftIcon
              iconName="mail-outline"
            />

            <View className=" items-end gap-1">
              <CustomInput
                ref={passRef}
                returnKeyType="next"
                onSubmitEditing={() =>
                  isLogin ? submit() : schRef.current?.focus()
                }
                value={form.pass}
                onChangeText={(value) => update("pass", value)}
                placeholder="Password"
                leftIcon
                iconName="lock-closed-outline"
                secureTextEntry
              />

              {isLogin && (
                <Pressable
                  className="py-1 pr-2"
                  onPress={() => setShowReset(!showReset)}
                >
                  <Text className="text-orange-500 text-xs underline">
                    {showReset ? "Close" : "Forgot Password"}
                  </Text>
                </Pressable>
              )}
            </View>

            {!isLogin && (
              <>
                <CustomInput
                  ref={schRef}
                  returnKeyType="next"
                  onSubmitEditing={() => classRef.current?.focus()}
                  value={form.sch}
                  onChangeText={(value) => {
                    update("sch", value);
                    debouncedSchool(value);
                  }}
                  placeholder="School Code (e.g SCH001)"
                  leftIcon
                  iconName="qr-code-outline"
                />

                <View className="relative z-50">
                  <CustomInput
                    ref={classRef}
                    returnKeyType="next"
                    onSubmitEditing={() => codeRef.current?.focus()}
                    readOnly
                    value={form.classId}
                    onChangeText={(value) => update("classId", value)}
                    placeholder="Class (e.g Grade 12A)"
                    leftIcon
                    iconName="school-outline"
                  />

                  {loadingClasses && (
                    <Text className="px-4 mt-1 text-orange-500 text-xs">
                      Loading classes. Please wait.
                    </Text>
                  )}

                  {open && classes.length && (
                    <View
                      className={`${isDark ? "bg-slate-950" : "bg-slate-200"} absolute left-0 w-full border border-orange-500 rounded-lg shadow-lg z-50`}
                      style={{
                        elevation: 10,
                        zIndex: 100,
                        bottom: "110%",
                        padding: 8,
                      }}
                    >
                      <View className="flex-row justify-between items-center mb-2">
                        <Text className="text-orange-500 text-sm px-4 mb-2">
                          Choose Class
                        </Text>
                        <Pressable
                          onPress={() => setOpen(false)}
                          className="bg-orange-500 size-6 rounded-lg items-center justify-center"
                        >
                          <Text className="text-slate-100">
                            <Ionicons name="close" />
                          </Text>
                        </Pressable>
                      </View>

                      <FlatList
                        numColumns={3}
                        scrollEnabled={false}
                        data={classes}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                          <View className="flex-1 px-2 mb-2 mx-1 items-center justify-center">
                            <Pressable
                              onPress={() => {
                                update("classId", item.name || item.id);
                                setOpen(false);
                                codeRef.current?.focus();
                              }}
                              className={`w-full py-1 rounded-full items-center border border-orange-500 justify-center ${isDark ? "bg-slate-900" : "bg-slate-100"}`}
                            >
                              <Text className="text-orange-500 text-xs">
                                {item.name || item.id}
                              </Text>
                            </Pressable>
                          </View>
                        )}
                      />
                    </View>
                  )}
                </View>

                <CustomInput
                  ref={codeRef}
                  returnKeyType="done"
                  onSubmitEditing={submit}
                  value={form.signupCode}
                  onChangeText={(value) => {
                    update("signupCode", value);
                  }}
                  placeholder="Go-Ahead Code"
                  leftIcon
                  iconName="receipt-outline"
                />
              </>
            )}
          </View>

          {!showReset && (
            <PrimaryButton
              loading={loading}
              onPress={async () => await submit()}
              text={isLogin ? "Log In" : "Sign Up"}
            />
          )}

          {showReset && isLogin && (
            <View className="w-full -mt-4">
              <Text className="text-orange-500 text-center text-xs mb-2">
                { resetSent ? 'Link sent to your inbox. Click close to continue' : 'Enter Email To Continue'}
              </Text>
              <PrimaryButton
                loading={loading}
                onPress={handleReset}
                text="Reset Password"
              />
            </View>
          )}

          <Text className="text-red-500 text-xs text-center">{error}</Text>

          <View className="flex-row items-center gap-2">
            <Text className="text-slate-400 text-xs">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </Text>

            <Pressable
              className="py-1"
              onPress={() => {
                setShowReset(false);
                setIsLogin(!isLogin);
              }}
            >
              <Text className="text-orange-500 text-xs underline">
                {isLogin ? "Create account" : "Login"}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Auth;
