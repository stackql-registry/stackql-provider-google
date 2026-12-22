--- 
title: objects_content
hide_title: false
hide_table_of_contents: false
keywords:
  - objects_content
  - storage
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the objects_content resource in the google storage service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>objects_content</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="objects_content" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.storage.objects_content" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="download"
    values={[
        { label: 'download', value: 'download' }
    ]}
>
<TabItem value="download">

The raw content of the object.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="contents" /></td>
    <td><code>string</code></td>
    <td>The text content of the object.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#download"><CopyableCode code="download" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-object"><code>object</code></a></td>
    <td><a href="#parameter-generation"><code>generation</code></a>, <a href="#parameter-if_generation_match"><code>if_generation_match</code></a>, <a href="#parameter-if_generation_not_match"><code>if_generation_not_match</code></a>, <a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-restore_token"><code>restore_token</code></a>, <a href="#parameter-soft_deleted"><code>soft_deleted</code></a>, <a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Downloads the content of an object as text and returns it in the contents field. Text (non-binary) objects only: content is read as a string, so binary object content is unsupported and may be mangled (base64 encoding is not supported). Object names containing slashes must be URL-encoded in the object parameter (for example env%2Fterraform.tfstate), as with the objects get method.</td>
</tr>
<tr>
    <td><a href="#upload"><CopyableCode code="upload" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-data__contents"><code>data__contents</code></a></td>
    <td><a href="#parameter-content_encoding"><code>content_encoding</code></a>, <a href="#parameter-if_generation_match"><code>if_generation_match</code></a>, <a href="#parameter-if_generation_not_match"><code>if_generation_not_match</code></a>, <a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a>, <a href="#parameter-kms_key_name"><code>kms_key_name</code></a>, <a href="#parameter-predefined_acl"><code>predefined_acl</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Uploads object content provided as a text string in the contents field, creating the object or overwriting the content of an existing object (use ifGenerationMatch = 0 for a create-only conditional write). Text (non-binary) content only: binary content is unsupported and may be mangled (base64 encoding is not supported). When the content is itself valid JSON (for example a terraform.tfstate file), wrap the value in the string() function - for example data__contents = string('&#123;...&#125;') - to store it byte-for-byte; without string() the stackql parser interprets valid JSON values as objects and the content is stored as normalized (compact) JSON.</td>
</tr>
<tr>
    <td><a href="#upload"><CopyableCode code="upload" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-data__contents"><code>data__contents</code></a></td>
    <td><a href="#parameter-content_encoding"><code>content_encoding</code></a>, <a href="#parameter-if_generation_match"><code>if_generation_match</code></a>, <a href="#parameter-if_generation_not_match"><code>if_generation_not_match</code></a>, <a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a>, <a href="#parameter-kms_key_name"><code>kms_key_name</code></a>, <a href="#parameter-predefined_acl"><code>predefined_acl</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Uploads object content provided as a text string in the contents field, creating the object or overwriting the content of an existing object (use ifGenerationMatch = 0 for a create-only conditional write). Text (non-binary) content only: binary content is unsupported and may be mangled (base64 encoding is not supported). When the content is itself valid JSON (for example a terraform.tfstate file), wrap the value in the string() function - for example data__contents = string('&#123;...&#125;') - to store it byte-for-byte; without string() the stackql parser interprets valid JSON values as objects and the content is stored as normalized (compact) JSON.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-bucket">
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-object">
    <td><CopyableCode code="object" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-content_encoding">
    <td><CopyableCode code="content_encoding" /></td>
    <td><code>string</code></td>
    <td> (wire: contentEncoding)</td>
</tr>
<tr id="parameter-generation">
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td></td>
</tr>
<tr id="parameter-if_generation_match">
    <td><CopyableCode code="if_generation_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifGenerationMatch)</td>
</tr>
<tr id="parameter-if_generation_not_match">
    <td><CopyableCode code="if_generation_not_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifGenerationNotMatch)</td>
</tr>
<tr id="parameter-if_metageneration_match">
    <td><CopyableCode code="if_metageneration_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifMetagenerationMatch)</td>
</tr>
<tr id="parameter-if_metageneration_not_match">
    <td><CopyableCode code="if_metageneration_not_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifMetagenerationNotMatch)</td>
</tr>
<tr id="parameter-kms_key_name">
    <td><CopyableCode code="kms_key_name" /></td>
    <td><code>string</code></td>
    <td> (wire: kmsKeyName)</td>
</tr>
<tr id="parameter-predefined_acl">
    <td><CopyableCode code="predefined_acl" /></td>
    <td><code>string</code></td>
    <td> (wire: predefinedAcl)</td>
</tr>
<tr id="parameter-projection">
    <td><CopyableCode code="projection" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-restore_token">
    <td><CopyableCode code="restore_token" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreToken)</td>
</tr>
<tr id="parameter-soft_deleted">
    <td><CopyableCode code="soft_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: softDeleted)</td>
</tr>
<tr id="parameter-user_project">
    <td><CopyableCode code="user_project" /></td>
    <td><code>string</code></td>
    <td> (wire: userProject)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="download"
    values={[
        { label: 'download', value: 'download' }
    ]}
>
<TabItem value="download">

Downloads the content of an object as text and returns it in the contents field. Text (non-binary) objects only: content is read as a string, so binary object content is unsupported and may be mangled (base64 encoding is not supported). Object names containing slashes must be URL-encoded in the object parameter (for example env%2Fterraform.tfstate), as with the objects get method.

```sql
SELECT
contents
FROM google.storage.objects_content
WHERE bucket = '{{ bucket }}' -- required
AND object = '{{ object }}' -- required
AND generation = '{{ generation }}'
AND if_generation_match = '{{ if_generation_match }}'
AND if_generation_not_match = '{{ if_generation_not_match }}'
AND if_metageneration_match = '{{ if_metageneration_match }}'
AND if_metageneration_not_match = '{{ if_metageneration_not_match }}'
AND projection = '{{ projection }}'
AND restore_token = '{{ restore_token }}'
AND soft_deleted = '{{ soft_deleted }}'
AND user_project = '{{ user_project }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="upload"
    values={[
        { label: 'upload', value: 'upload' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="upload">

Uploads object content provided as a text string in the contents field, creating the object or overwriting the content of an existing object (use ifGenerationMatch = 0 for a create-only conditional write). Text (non-binary) content only: binary content is unsupported and may be mangled (base64 encoding is not supported). When the content is itself valid JSON (for example a terraform.tfstate file), wrap the value in the string() function - for example data__contents = string('&#123;...&#125;') - to store it byte-for-byte; without string() the stackql parser interprets valid JSON values as objects and the content is stored as normalized (compact) JSON.

```sql
INSERT INTO google.storage.objects_content (
data__contents,
bucket,
name,
content_encoding,
if_generation_match,
if_generation_not_match,
if_metageneration_match,
if_metageneration_not_match,
kms_key_name,
predefined_acl,
projection,
user_project
)
SELECT 
'{{ contents }}' /* required */,
'{{ bucket }}',
'{{ name }}',
'{{ content_encoding }}',
'{{ if_generation_match }}',
'{{ if_generation_not_match }}',
'{{ if_metageneration_match }}',
'{{ if_metageneration_not_match }}',
'{{ kms_key_name }}',
'{{ predefined_acl }}',
'{{ projection }}',
'{{ user_project }}'
RETURNING
id,
name,
acl,
bucket,
cacheControl,
componentCount,
contentDisposition,
contentEncoding,
contentLanguage,
contentType,
contexts,
crc32c,
customTime,
customerEncryption,
etag,
eventBasedHold,
generation,
hardDeleteTime,
kind,
kmsKeyName,
md5Hash,
mediaLink,
metadata,
metageneration,
owner,
restoreToken,
retention,
retentionExpirationTime,
selfLink,
size,
softDeleteTime,
storageClass,
temporaryHold,
timeCreated,
timeDeleted,
timeFinalized,
timeStorageClassUpdated,
updated,
zonalAvailabilityInfo
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: objects_content
  props:
    - name: bucket
      value: "{{ bucket }}"
      description: Required parameter for the objects_content resource.
    - name: name
      value: "{{ name }}"
      description: Required parameter for the objects_content resource.
    - name: contents
      value: "{{ contents }}"
      description: |
        The text content of the object. Text (non-binary) content only.
    - name: content_encoding
      value: "{{ content_encoding }}"
    - name: if_generation_match
      value: "{{ if_generation_match }}"
    - name: if_generation_not_match
      value: "{{ if_generation_not_match }}"
    - name: if_metageneration_match
      value: "{{ if_metageneration_match }}"
    - name: if_metageneration_not_match
      value: "{{ if_metageneration_not_match }}"
    - name: kms_key_name
      value: "{{ kms_key_name }}"
    - name: predefined_acl
      value: "{{ predefined_acl }}"
    - name: projection
      value: "{{ projection }}"
    - name: user_project
      value: "{{ user_project }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="upload"
    values={[
        { label: 'upload', value: 'upload' }
    ]}
>
<TabItem value="upload">

Uploads object content provided as a text string in the contents field, creating the object or overwriting the content of an existing object (use ifGenerationMatch = 0 for a create-only conditional write). Text (non-binary) content only: binary content is unsupported and may be mangled (base64 encoding is not supported). When the content is itself valid JSON (for example a terraform.tfstate file), wrap the value in the string() function - for example data__contents = string('&#123;...&#125;') - to store it byte-for-byte; without string() the stackql parser interprets valid JSON values as objects and the content is stored as normalized (compact) JSON.

```sql
REPLACE google.storage.objects_content
SET 
data__contents = '{{ contents }}'
WHERE 
bucket = '{{ bucket }}' --required
AND name = '{{ name }}' --required
AND data__contents = '{{ contents }}' --required
AND content_encoding = '{{ content_encoding}}'
AND if_generation_match = '{{ if_generation_match}}'
AND if_generation_not_match = '{{ if_generation_not_match}}'
AND if_metageneration_match = '{{ if_metageneration_match}}'
AND if_metageneration_not_match = '{{ if_metageneration_not_match}}'
AND kms_key_name = '{{ kms_key_name}}'
AND predefined_acl = '{{ predefined_acl}}'
AND projection = '{{ projection}}'
AND user_project = '{{ user_project}}'
RETURNING
id,
name,
acl,
bucket,
cacheControl,
componentCount,
contentDisposition,
contentEncoding,
contentLanguage,
contentType,
contexts,
crc32c,
customTime,
customerEncryption,
etag,
eventBasedHold,
generation,
hardDeleteTime,
kind,
kmsKeyName,
md5Hash,
mediaLink,
metadata,
metageneration,
owner,
restoreToken,
retention,
retentionExpirationTime,
selfLink,
size,
softDeleteTime,
storageClass,
temporaryHold,
timeCreated,
timeDeleted,
timeFinalized,
timeStorageClassUpdated,
updated,
zonalAvailabilityInfo;
```
</TabItem>
</Tabs>
