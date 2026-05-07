gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDplayeroneObjects1= [];
gdjs.Untitled_32sceneCode.GDplayeroneObjects2= [];
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1= [];
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects2= [];
gdjs.Untitled_32sceneCode.GDP1BULLETObjects1= [];
gdjs.Untitled_32sceneCode.GDP1BULLETObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDHPTEXTObjects1= [];
gdjs.Untitled_32sceneCode.GDHPTEXTObjects2= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDP1BULLETObjects1Objects = Hashtable.newFrom({"P1BULLET": gdjs.Untitled_32sceneCode.GDP1BULLETObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDP1BULLETObjects1Objects = Hashtable.newFrom({"P1BULLET": gdjs.Untitled_32sceneCode.GDP1BULLETObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERTWOObjects1Objects = Hashtable.newFrom({"PLAYERTWO": gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayeroneObjects1Objects = Hashtable.newFrom({"playerone": gdjs.Untitled_32sceneCode.GDplayeroneObjects1});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("playerone"), gdjs.Untitled_32sceneCode.GDplayeroneObjects1);
gdjs.Untitled_32sceneCode.GDP1BULLETObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDplayeroneObjects1[i].getBehavior("FireBullet").FireTowardPosition(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDP1BULLETObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 350, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.multiplayer.isCurrentPlayerHost());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[i].getBehavior("FireBullet").FireTowardPosition(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber(), gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 350, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "lolers", 0.01, null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HPTEXT"), gdjs.Untitled_32sceneCode.GDHPTEXTObjects1);
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);
gdjs.copyArray(runtimeScene.getObjects("playerone"), gdjs.Untitled_32sceneCode.GDplayeroneObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDplayeroneObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDplayeroneObjects1[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber((( gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[0].getPointY("")));
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDHPTEXTObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDHPTEXTObjects1[i].getBehavior("Text").setText("red has " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5))) + " hp and blue has " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6))) + " hp left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[i].getBehavior("MultiplayerObject").setPlayerObjectOwnership(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Up");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("playerone"), gdjs.Untitled_32sceneCode.GDplayeroneObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDplayeroneObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
}

}


{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(5);
variables._declare("hp1", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(5);
variables._declare("hp2", variable);
}
gdjs.Untitled_32sceneCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.multiplayer.isCurrentPlayerHost());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Up");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
}
gdjs.Untitled_32sceneCode.localVariables.pop();

}


{

gdjs.copyArray(runtimeScene.getObjects("P1BULLET"), gdjs.Untitled_32sceneCode.GDP1BULLETObjects1);
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDP1BULLETObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERTWOObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("playerone"), gdjs.Untitled_32sceneCode.GDplayeroneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayeroneObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).sub(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("playerone"), gdjs.Untitled_32sceneCode.GDplayeroneObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDplayeroneObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYERTWO"), gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDplayeroneObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDP1BULLETObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDP1BULLETObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHPTEXTObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHPTEXTObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
gdjs.Untitled_32sceneCode.GDplayeroneObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDplayeroneObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERTWOObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDP1BULLETObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDP1BULLETObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHPTEXTObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHPTEXTObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
