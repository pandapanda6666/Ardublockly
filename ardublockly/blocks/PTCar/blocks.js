/**
 * @license Licensed under the Apache License, Version 2.0 (the "License"):
 *          https://www.apache.org/licenses/LICENSE-2.0
 */

/**
 * @fileOverview Ardublockly JavaScript for the Blockly resources and bindings.
 */
'use strict';

goog.provide('Blockly.Blocks.user');

goog.require('Blockly.Blocks');

goog.require('Blockly.Types');

Blockly.Blocks.user.HUE = 315;

/* User define block */
Blockly.Blocks['motor_ywrobot_tb6612fng_left'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("YwRobot TB6612FNG")
        .appendField("左輪 頻道")
        .appendField(new Blockly.FieldDropdown([["M1","1"], ["M2","2"]]), "motor_n")
        .appendField(new Blockly.FieldDropdown([["正轉","0"], ["反轉","1"], ["停止","2"]]), "motor_direction");
    this.appendValueInput("motor_speed")

        .setAlign(Blockly.ALIGN_RIGHT)
        .appendField("速度",);
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("此積木僅支援 YwRobot TB6612FNG 電機擴充板");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['motor_ywrobot_tb6612fng_right'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("YwRobot TB6612FNG")
        .appendField("右輪 頻道")
        .appendField(new Blockly.FieldDropdown([["M1","1"], ["M2","2"]]), "motor_n")
        .appendField(new Blockly.FieldDropdown([["正轉","0"], ["反轉","1"], ["停止","2"]]), "motor_direction");
    this.appendValueInput("motor_speed")

        .setAlign(Blockly.ALIGN_RIGHT)
        .appendField("速度",);
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("此積木僅支援 YwRobot TB6612FNG 電機擴充板");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_init_vl53l0x'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("VL53L0X 雷射測距感測模組 初始化");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_vl53l0x'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("VL53L0X 雷射測距值(mm)");
    this.setInputsInline(true);
    this.setOutput(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_initqrt_5rc'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("YFROBOT QRT-5RC 循線模組 初始化");
    this.appendDummyInput()
        .appendField("使用腳位")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "IR1")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "IR2")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "IR3")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "IR4")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "IR5")
        .appendField("控制腳位")
        .appendField(new Blockly.FieldDropdown(Blockly.Arduino.Boards.selected.digitalPins), "EN");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_qrt_calibrate'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("QRT-5RC 循線模組 校準");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_qrt_read_save'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("讀取 QTR-5RC 循線模組 數值並儲存");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_qrt_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("QTR-5RC 循線模組 原始數值(0-2500)");
    this.setOutput(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_qrt_value'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("QTR-5RC 循線模組")
        .appendField(new Blockly.FieldDropdown([["IR1","0"], ["IR2","1"], ["IR3","2"], ["IR4","3"], ["IR5","4"]]), "ir_n_value")
        .appendField("數值");
    this.setOutput(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_init_eight_line'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("亞博智能 八路循線模組 初始化(I2C模式)");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_read_eight_line_value'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("亞博智能 八路循線模組 讀取並儲存數值");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['block_eight_value'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("八路循線模組")
        .appendField(new Blockly.FieldDropdown([["X1","X1"], ["X2","X2"], ["X3","X3"], ["X4","X4"], ["X5","X5"], ["X6","X6"], ["X7","X7"], ["X8","X8"]]), "Value_NAME")
        .appendField("數值");
    this.setOutput(true, null);
    this.setColour(315);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};