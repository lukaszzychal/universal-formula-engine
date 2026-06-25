#include <jni.h>
#include <string>
#include <vector>

#include "../../cpp-formula-catalog/include/formula_catalog_c.h"

static std::string j_last_err;

static std::string jstr(JNIEnv* env, jstring s) {
  const char* c = env->GetStringUTFChars(s, nullptr);
  std::string out = c ? c : "";
  if (c) env->ReleaseStringUTFChars(s, c);
  return out;
}

extern "C" JNIEXPORT jlong JNICALL
Java_dev_formulacatalog_FormulaCatalog_nativeLoad(JNIEnv* env, jclass, jstring path) {
  fc_catalog* c = nullptr;
  int rc = fc_catalog_load(jstr(env, path).c_str(), &c);
  if (rc != 0) { j_last_err = fc_last_error(); return 0; }
  return (jlong)(uintptr_t)c;
}

extern "C" JNIEXPORT void JNICALL
Java_dev_formulacatalog_FormulaCatalog_nativeFree(JNIEnv*, jclass, jlong handle) {
  if (!handle) return;
  fc_catalog_free((fc_catalog*)(uintptr_t)handle);
}

extern "C" JNIEXPORT jdouble JNICALL
Java_dev_formulacatalog_FormulaCatalog_nativeEval(JNIEnv* env, jclass, jlong handle,
                                                  jstring formulaId, jstring solve,
                                                  jobjectArray keys, jdoubleArray values) {
  if (!handle) { j_last_err = "handle=0"; return NAN; }

  jsize n = env->GetArrayLength(keys);
  std::vector<std::string> kbuf;
  kbuf.reserve((size_t)n);
  std::vector<const char*> kptr;
  kptr.reserve((size_t)n);

  for (jsize i=0;i<n;i++) {
    auto ks = (jstring)env->GetObjectArrayElement(keys, i);
    kbuf.push_back(jstr(env, ks));
  }
  for (auto& s : kbuf) kptr.push_back(s.c_str());

  std::vector<double> vbuf((size_t)n);
  env->GetDoubleArrayRegion(values, 0, n, vbuf.data());

  double out = 0.0;
  int rc = fc_evaluate((fc_catalog*)(uintptr_t)handle, jstr(env, formulaId).c_str(), jstr(env, solve).c_str(),
                       (int)n, kptr.data(), vbuf.data(), &out);
  if (rc != 0) { j_last_err = fc_last_error(); return NAN; }
  return out;
}

extern "C" JNIEXPORT jstring JNICALL
Java_dev_formulacatalog_FormulaCatalog_nativeLastError(JNIEnv* env, jclass) {
  return env->NewStringUTF(j_last_err.c_str());
}
