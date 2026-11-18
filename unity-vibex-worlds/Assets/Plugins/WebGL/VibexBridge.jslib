mergeInto(LibraryManager.library, {
  Vibex_NotifyWorldLoaded: function (worldIdPtr, instrumentPtr) {
    var worldId = UTF8ToString(worldIdPtr);
    var instrument = UTF8ToString(instrumentPtr);
    if (window.vibexUnityCallbacks && typeof window.vibexUnityCallbacks.onWorldLoaded === 'function') {
      window.vibexUnityCallbacks.onWorldLoaded(worldId, instrument);
    }
  },

  Vibex_NotifyLandmarkInteracted: function (landmarkIdPtr, effectTypePtr) {
    var landmarkId = UTF8ToString(landmarkIdPtr);
    var effectType = UTF8ToString(effectTypePtr);
    if (window.vibexUnityCallbacks && typeof window.vibexUnityCallbacks.onLandmarkInteracted === 'function') {
      window.vibexUnityCallbacks.onLandmarkInteracted(landmarkId, effectType);
    }
  },

  Vibex_NotifyCameraChanged: function (x, y, zoom) {
    if (window.vibexUnityCallbacks && typeof window.vibexUnityCallbacks.onCameraChanged === 'function') {
      window.vibexUnityCallbacks.onCameraChanged({ x: x, y: y, zoom: zoom });
    }
  },

  Vibex_NotifyLessonNodeSelected: function (lessonIdPtr) {
    var lessonId = UTF8ToString(lessonIdPtr);
    if (window.vibexUnityCallbacks && typeof window.vibexUnityCallbacks.onLessonNodeSelected === 'function') {
      window.vibexUnityCallbacks.onLessonNodeSelected(lessonId);
    }
  }
});
