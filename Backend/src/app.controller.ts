import {
  Controller,
  Get,
  UseGuards,
  Param,
  Res,
  NotFoundException,
  Post,
  Body,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AppService } from './app.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { join } from 'path';
import * as fs from 'fs';
import { config } from './constants';

@ApiTags('Users')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  convertIndices(indices: number[], length: number): number[] {
    const result = new Array(length).fill(0);
    indices.forEach((index) => {
      index = index - 1;
      if (index >= 0 && index < length) {
        result[index] = 100;
      }
    });
    return result;
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('scoreboard')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve a sorted list of users' })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of users with their username and balance.',
    schema: {
      example: [
        {
          userName: 'k3rn3lpanic',
          balance: 2.1,
        },
      ],
    },
  })
  async getUsers(@CurrentUser() user: { _id: string; username: string }) {
    return {
      userRank:
        (await this.appService.getUsersSorted()).findIndex(
          (item) => item.username === user.username,
        ) + 1,
      scoreboard: (await this.appService.getUsersSorted()).map((item) => {
        return {
          userName: item.username,
          balance: item.balance,
          solvedChallenges: this.convertIndices(item.solvedChallenges, 10),
        };
      }),
    };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve user profile' })
  @ApiResponse({
    status: 200,
    description: 'Returns the user profile.',
    schema: {
      example: {
        _id: '67af9fc5f298ef26f478531f',
        balance: 2.1,
        password: 'brooo',
        rpcUrl: 'http://127.0.0.1:24725',
        username: 'k3rn3lpanic',
        portNumber: 24725,
        privateKey:
          '8ce70567684b6ac904c346da85276ed037785ccadab17df9832b1d2d30733b89',
        solvedChallenges: [],
      },
    },
  })
  async getProfile(@CurrentUser() user: { _id: string; username: string }) {
    const userInformation = await this.appService.getUserProfile(user.username);
    return {
      ...userInformation['_doc'],
      privateKey: process.env.PRIVATE_KEY as string,
    };
  }

  @Get('files')
  @ApiOperation({ summary: 'List file IDs from the resources folder' })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of file IDs.',
    schema: {
      type: 'object',
      example: { files: ['1.sol', '2.sol'] },
    },
  })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getFiles() {
    const resourcesDir = join(__dirname, '..', 'resources');
    const files = fs.existsSync(resourcesDir)
      ? fs.readdirSync(resourcesDir)
      : [];
    files.sort((a, b) => parseInt(a.split('.')[0]) - parseInt(b.split('.')[0]));
    return { files };
  }

  @Get('files/:fileId')
  @ApiOperation({ summary: 'Download a file by its fileId' })
  @ApiResponse({
    status: 200,
    description: 'Returns the requested file as a downloadable attachment.',
    content: {
      'application/octet-stream': {
        schema: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'File does not exist' })
  getFile(@Param('fileId') fileId: string, @Res() res) {
    const filePath = join(__dirname, '..', 'resources', fileId);
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('File does not exist');
    }
    return res.download(filePath);
  }

  @Get('challenges/addresses')
  @ApiOperation({
    summary: 'Retrieve challenge contract addresses by order of deployment',
  })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of challenge contract addresses.',
    schema: {
      type: 'object',
      example: { addresses: ['0x1234...', '0x5678...'] },
    },
  })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getChallengeAddresses() {
    return { addresses: process.env.CONTRACTS.split(',') };
  }

  @Post('/setFrozen')
  async setFrozen() {
    config.isFrozen = !config.isFrozen;
  }
}
