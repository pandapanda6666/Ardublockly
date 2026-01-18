Blockly.Arduino['motor_ywrobot_tb6612fng_left'] = function(block) {
  var dropdown_motor_n = block.getFieldValue('motor_n');
  var dropdown_motor_direction = block.getFieldValue('motor_direction');
  var value_motor_speed = Blockly.Arduino.valueToCode(block, 'motor_speed', Blockly.Arduino.ORDER_ATOMIC);
  // TODO: Assemble Arduino into code variable.
  


  Blockly.Arduino.definitions_['motor_c'] = 'void motor_c (int motor_n,int direction_m,int speed_m ) {\n'+
					'  /* motor_n：代表驅動的馬達編號(1 為 M1；2 為 M2)*/\n'+
					'  /* direction_m：代表馬達的旋轉方向(0 為順時針；1 為逆時針；2 為停止 */\n'+
					'  /* speed_m：代表馬達的旋轉速度(從 0 到 255)，數值愈大，旋轉速度愈快 */\n'+
					'  if (motor_n == 1) {\n'+
					'      if (direction_m == 2) {\n'+
					'        digitalWrite(4, direction_m);\n'+
					'        analogWrite(5, 0);\n'+
					'      } else {\n'+
					'        digitalWrite(4, direction_m);\n'+
					'        analogWrite(5, speed_m);\n'+
					'      }\n'+
					'    } else {\n'+
					'      if (direction_m == 2) {\n'+
					'        digitalWrite(7, direction_m);\n'+
					'        analogWrite(6, 0);\n'+
					'      } else {\n'+
					'        digitalWrite(7, direction_m);\n'+
					'        analogWrite(6, speed_m);\n'+
					'      }\n'+
					'   }\n'+
                                        '}';


  Blockly.Arduino.setups_['pinmode_'+ 4] = 'pinMode(4, OUTPUT);    // 腳位 4 控制 M1 的旋轉方向';
  Blockly.Arduino.setups_['pinmode_'+ 5] = 'pinMode(5, OUTPUT);    // 腳位 5 控制 M1 的旋轉速度';
  Blockly.Arduino.setups_['pinmode_'+ 6] = 'pinMode(6, OUTPUT);    // 腳位 6 控制 M2 的旋轉速度';
  Blockly.Arduino.setups_['pinmode_'+ 7] = 'pinMode(7, OUTPUT);    // 腳位 7 控制 M2 的旋轉方向';
  
  
  
  var code = 'motor_c('+ dropdown_motor_n +', '+ dropdown_motor_direction +', '+ value_motor_speed +');\n';

  return code;
};

Blockly.Arduino['motor_ywrobot_tb6612fng_right'] = function(block) {
  var dropdown_motor_n = block.getFieldValue('motor_n');
  var dropdown_motor_direction = block.getFieldValue('motor_direction');
  var value_motor_speed = Blockly.Arduino.valueToCode(block, 'motor_speed', Blockly.Arduino.ORDER_ATOMIC);
  // TODO: Assemble Arduino into code variable.
  


  Blockly.Arduino.definitions_['motor_c'] = 'void motor_c (int motor_n,int direction_m,int speed_m ) {\n'+
					'  /* motor_n：代表驅動的馬達編號(1 為 M1；2 為 M2)*/\n'+
					'  /* direction_m：代表馬達的旋轉方向(0 為順時針；1 為逆時針；2 為停止 */\n'+
					'  /* speed_m：代表馬達的旋轉速度(從 0 到 255)，數值愈大，旋轉速度愈快 */\n'+
					'  if (motor_n == 1) {\n'+
					'      if (direction_m == 2) {\n'+
					'        digitalWrite(4, direction_m);\n'+
					'        analogWrite(5, 0);\n'+
					'      } else {\n'+
					'        digitalWrite(4, direction_m);\n'+
					'        analogWrite(5, speed_m);\n'+
					'      }\n'+
					'    } else {\n'+
					'      if (direction_m == 2) {\n'+
					'        digitalWrite(7, direction_m);\n'+
					'        analogWrite(6, 0);\n'+
					'      } else {\n'+
					'        digitalWrite(7, direction_m);\n'+
					'        analogWrite(6, speed_m);\n'+
					'      }\n'+
					'   }\n'+
                                        '}';


  Blockly.Arduino.setups_['pinmode_'+ 4] = 'pinMode(4, OUTPUT);    // 腳位 4 控制 M1 的旋轉方向';
  Blockly.Arduino.setups_['pinmode_'+ 5] = 'pinMode(5, OUTPUT);    // 腳位 5 控制 M1 的旋轉速度';
  Blockly.Arduino.setups_['pinmode_'+ 6] = 'pinMode(6, OUTPUT);    // 腳位 6 控制 M2 的旋轉速度';
  Blockly.Arduino.setups_['pinmode_'+ 7] = 'pinMode(7, OUTPUT);    // 腳位 7 控制 M2 的旋轉方向';
  
  
  
  var code = 'motor_c('+ dropdown_motor_n +', '+ dropdown_motor_direction +', '+ value_motor_speed +');\n';

  return code;
};

Blockly.Arduino['block_init_vl53l0x'] = function(block) {
  var dropdown_vl53l0x_mode_accuracy = block.getFieldValue('vl53l0x_mode_accuracy');
  var dropdown_vl53l0x_mode_measurement = block.getFieldValue('vl53l0x_mode_measurement');
  // TODO: Assemble Arduino into code variable.

  Blockly.Arduino.addInclude('DFRobot_VL53L0X','#include <DFRobot_VL53L0X.h>');
  Blockly.Arduino.addDeclaration('vl53l0x','DFRobot_VL53L0X vl53l0x;');
  Blockly.Arduino.addSetup('Wire','Wire.begin();',true);
  Blockly.Arduino.addSetup('vl53l0x.begin','vl53l0x.begin();',true);
  Blockly.Arduino.addSetup ('vl53l0x.setMode','vl53l0x.setMode(' + dropdown_vl53l0x_mode_measurement + ',' + dropdown_vl53l0x_mode_accuracy + ');',true);

  var code = '';
  return code;
};

Blockly.Arduino['block_vl53l0x'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  Blockly.Arduino.addInclude('Wire','#include <Wire.h>');  
  Blockly.Arduino.addInclude('VL53L0X','#include <VL53L0X.h>');  

  Blockly.Arduino.addDeclaration('VL53L0X','VL53L0X sensor;');
  
  Blockly.Arduino.addSetup('Wire','Wire.begin();',true);
  Blockly.Arduino.addSetup('init_VL53L0X','sensor.init();',true);
  Blockly.Arduino.addSetup('Continuous','sensor.startContinuous();',true);
  
  var code = 'sensor.readRangeContinuousMillimeters()';
  // TODO: Change ORDER_NONE to the correct strength.
  return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['block_initqrt_5rc'] = function(block) {
  var dropdown_ir1 = block.getFieldValue('IR1');
  var dropdown_ir2 = block.getFieldValue('IR2');
  var dropdown_ir3 = block.getFieldValue('IR3');
  var dropdown_ir4 = block.getFieldValue('IR4');
  var dropdown_ir5 = block.getFieldValue('IR5');
  var dropdown_en = block.getFieldValue('EN');
  // TODO: Assemble Arduino into code variable.
  Blockly.Arduino.addInclude('QTRSensors','#include <QTRSensors.h>');
  
  Blockly.Arduino.addDeclaration('QTRSensors','QTRSensors qtr;');

  Blockly.Arduino.addSetup('setTypeRC','qtr.setTypeRC();',true);
  Blockly.Arduino.addSetup('setSensorPins','qtr.setSensorPins((const uint8_t[]){' + dropdown_ir1 + ',' + dropdown_ir2 + ',' + dropdown_ir3 + ',' + dropdown_ir4 + ',' + dropdown_ir5 + '},5);',true);
  Blockly.Arduino.addSetup('setEmitterPin','qtr.setEmitterPin(' + dropdown_en + ');',true);
  
  var code = '';
  return code;
}; 

Blockly.Arduino['block_qrt_calibrate'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  Blockly.Arduino.addSetup('calibrate','qtr.calibrate();',true);
  var code = '';
  return code;
};

Blockly.Arduino['block_qrt_read_save'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  
  Blockly.Arduino.addVariable('sensorValues','uint16_t sensorValues[5];',true);
  
  var code = 'qtr.readLineBlack(sensorValues);\n';
  return code;
};

Blockly.Arduino['block_qrt_read'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  var code = 'qtr.readLineBlack(sensorValues)';
  // TODO: Change ORDER_NONE to the correct strength.
  return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['block_qrt_value'] = function(block) {
  var dropdown_ir_n_value = block.getFieldValue('ir_n_value');
  // TODO: Assemble Arduino into code variable.
  var code = 'sensorValues[' + dropdown_ir_n_value + ']';
  // TODO: Change ORDER_NONE to the correct strength.
  return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['block_init_eight_line'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  Blockly.Arduino.addInclude('Wire.h','#include <Wire.h>');
  
  Blockly.Arduino.addSetup('Wire.begin','Wire.begin();',true);  
  Blockly.Arduino.addSetup('Wire.beginTransmission','Wire.beginTransmission(0x12); // I2C設備的地址',true);
  Blockly.Arduino.addSetup('Wire.write','Wire.write(0x30); // 暫存器地址',true);
  Blockly.Arduino.addSetup('Wire.endTransmission','Wire.endTransmission();',true);
  
  Blockly.Arduino.addVariable('eight_value','uint8_t eight_X1,eight_X2,eight_X3,eight_X4,eight_X5,eight_X6,eight_X7,eight_X8;',true);
  Blockly.Arduino.addVariable('eight_data','byte eight_data = 0; // 用於儲存八路循線模組讀取的數值\n',true);

  var code = ''
  return code;
};

Blockly.Arduino['block_read_eight_line_value'] = function(block) {
  // TODO: Assemble Arduino into code variable.
  var code = 'Wire.requestFrom(0x12, 1);\n'+
			 'while (Wire.available()) {\n'+
			 '  eight_data = Wire.read(); // 請取數值\n'+
			 '  }\n'+
			 '\n'+
			 'eight_X1 = !((eight_data>>7)&0x01);\n'+
			 'eight_X2 = !((eight_data>>6)&0x01);\n'+
			 'eight_X3 = !((eight_data>>5)&0x01);\n'+
			 'eight_X4 = !((eight_data>>4)&0x01);\n'+
			 'eight_X5 = !((eight_data>>3)&0x01);\n'+
			 'eight_X6 = !((eight_data>>2)&0x01);\n'+
			 'eight_X7 = !((eight_data>>1)&0x01);\n'+
			 'eight_X8 = !((eight_data>>0)&0x01);\n'+
			 'delay(10);\n'
  return code;
};

Blockly.Arduino['block_eight_value'] = function(block) {
  var dropdown_value_name = block.getFieldValue('Value_NAME');
  // TODO: Assemble Arduino into code variable.
  var code = 'eight_' + dropdown_value_name
  // TODO: Change ORDER_NONE to the correct strength.
  return [code, Blockly.Arduino.ORDER_NONE];
};