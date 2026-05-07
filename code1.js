gdjs.lobby_47titleCode = {};
gdjs.lobby_47titleCode.localVariables = [];
gdjs.lobby_47titleCode.idToCallbackMap = new Map();
gdjs.lobby_47titleCode.GDtotsObjects1= [];
gdjs.lobby_47titleCode.GDtotsObjects2= [];
gdjs.lobby_47titleCode.GDlobbyjoinObjects1= [];
gdjs.lobby_47titleCode.GDlobbyjoinObjects2= [];


gdjs.lobby_47titleCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.multiplayer.openLobbiesWindow(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isLobbyGameRunning();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


};

gdjs.lobby_47titleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.lobby_47titleCode.GDtotsObjects1.length = 0;
gdjs.lobby_47titleCode.GDtotsObjects2.length = 0;
gdjs.lobby_47titleCode.GDlobbyjoinObjects1.length = 0;
gdjs.lobby_47titleCode.GDlobbyjoinObjects2.length = 0;

gdjs.lobby_47titleCode.eventsList0(runtimeScene);
gdjs.lobby_47titleCode.GDtotsObjects1.length = 0;
gdjs.lobby_47titleCode.GDtotsObjects2.length = 0;
gdjs.lobby_47titleCode.GDlobbyjoinObjects1.length = 0;
gdjs.lobby_47titleCode.GDlobbyjoinObjects2.length = 0;


return;

}

gdjs['lobby_47titleCode'] = gdjs.lobby_47titleCode;
