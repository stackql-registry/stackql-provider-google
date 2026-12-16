--- 
title: images
hide_title: false
hide_table_of_contents: false
keywords:
  - images
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the images resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>images</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="images" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.images" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'get_from_family', value: 'get_from_family' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="architecture" /></td>
    <td><code>string</code></td>
    <td>The architecture of the image. Valid values are ARM64 or X86_64. (ARCHITECTURE_UNSPECIFIED, ARM64, X86_64)</td>
</tr>
<tr>
    <td><CopyableCode code="archiveSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Size of the image tar.gz archive stored in Google Cloud Storage (in bytes).</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="deprecated" /></td>
    <td><code>object</code></td>
    <td>Output only. The deprecation status associated with this image. (id: DeprecationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSizeGb" /></td>
    <td><code>string (int64)</code></td>
    <td>Size of the image when restored onto a persistent disk (in GB).</td>
</tr>
<tr>
    <td><CopyableCode code="enableConfidentialCompute" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this image is created from a confidential compute mode disk. [Output Only]: This field is not set by user, but from source disk.</td>
</tr>
<tr>
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td>The name of the image family to which this image belongs. The image family name can be from a publicly managed image family provided by Compute Engine, or from a custom image family you create. For example,centos-stream-9 is a publicly available image family. For more information, see Image family best practices.  When creating disks, you can specify an image family instead of a specific image name. The image family always returns its latest image that is not deprecated. The name of the image family must comply with RFC1035.</td>
</tr>
<tr>
    <td><CopyableCode code="guestOsFeatures" /></td>
    <td><code>array</code></td>
    <td>A list of features to enable on the guest operating system. Applicable only for bootable images. To see a list of available options, see theguestOSfeatures[].type parameter.</td>
</tr>
<tr>
    <td><CopyableCode code="imageEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>Encrypts the image using acustomer-supplied encryption key.  After you encrypt an image with a customer-supplied key, you must provide the same key if you use the image later (e.g. to create a disk from the image).  Customer-supplied encryption keys do not protect access to metadata of the disk.  If you do not provide an encryption key when creating the image, then the disk will be encrypted using an automatically generated key and you do not need to provide a key to use the image later. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#image for images. (default: compute#image)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this image, which is essentially a hash of the labels used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve an image.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels to apply to this image. These can be later modified by the setLabels method.</td>
</tr>
<tr>
    <td><CopyableCode code="licenseCodes" /></td>
    <td><code>array</code></td>
    <td>Integer license codes indicating which licenses are attached to this image.</td>
</tr>
<tr>
    <td><CopyableCode code="licenses" /></td>
    <td><code>array</code></td>
    <td>Any applicable license URI.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: ImageParams)</td>
</tr>
<tr>
    <td><CopyableCode code="rawDisk" /></td>
    <td><code>object</code></td>
    <td>The parameters of the raw disk image.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="shieldedInstanceInitialState" /></td>
    <td><code>object</code></td>
    <td>Set the secure boot keys of shielded instance. (id: InitialStateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDisk" /></td>
    <td><code>string</code></td>
    <td>URL of the source disk used to create this image. For example, the following are valid values:        - https://www.googleapis.com/compute/v1/projects/project/zones/zone/disks/disk     - projects/project/zones/zone/disks/disk     - zones/zone/disks/disk    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDiskEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>Thecustomer-supplied encryption key of the source disk. Required if the source disk is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDiskId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the disk used to create this image. This value may be used to determine whether the image was taken from the current or a previous instance of a given disk name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImage" /></td>
    <td><code>string</code></td>
    <td>URL of the source image used to create this image. The following are valid formats for the URL:        - https://www.googleapis.com/compute/v1/projects/project_id/global/    images/image_name    - projects/project_id/global/images/image_name    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImageEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>The customer-supplied encryption key of the source image. Required if the source image is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImageId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the image used to create this image. This value may be used to determine whether the image was taken from the current or a previous instance of a given image name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshot" /></td>
    <td><code>string</code></td>
    <td>URL of the source snapshot used to create this image. The following are valid formats for the URL:        - https://www.googleapis.com/compute/v1/projects/project_id/global/    snapshots/snapshot_name    - projects/project_id/global/snapshots/snapshot_name    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshotEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>The customer-supplied encryption key of the source snapshot. Required if the source snapshot is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshotId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the snapshot used to create this image. This value may be used to determine whether the snapshot was taken from the current or a previous instance of a given snapshot name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceType" /></td>
    <td><code>string</code></td>
    <td>The type of the image used to create this disk. The default and only valid value is RAW. (RAW) (default: RAW)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The status of the image. An image can be used to create other resources, such as instances, only after the image has been successfully created and the status is set to READY. Possible values are FAILED, PENDING, orREADY. (DELETING, FAILED, PENDING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLocations" /></td>
    <td><code>array</code></td>
    <td>Cloud Storage bucket storage location of the image (regional or multi-regional).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_from_family">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="architecture" /></td>
    <td><code>string</code></td>
    <td>The architecture of the image. Valid values are ARM64 or X86_64. (ARCHITECTURE_UNSPECIFIED, ARM64, X86_64)</td>
</tr>
<tr>
    <td><CopyableCode code="archiveSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Size of the image tar.gz archive stored in Google Cloud Storage (in bytes).</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="deprecated" /></td>
    <td><code>object</code></td>
    <td>Output only. The deprecation status associated with this image. (id: DeprecationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSizeGb" /></td>
    <td><code>string (int64)</code></td>
    <td>Size of the image when restored onto a persistent disk (in GB).</td>
</tr>
<tr>
    <td><CopyableCode code="enableConfidentialCompute" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this image is created from a confidential compute mode disk. [Output Only]: This field is not set by user, but from source disk.</td>
</tr>
<tr>
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td>The name of the image family to which this image belongs. The image family name can be from a publicly managed image family provided by Compute Engine, or from a custom image family you create. For example,centos-stream-9 is a publicly available image family. For more information, see Image family best practices.  When creating disks, you can specify an image family instead of a specific image name. The image family always returns its latest image that is not deprecated. The name of the image family must comply with RFC1035.</td>
</tr>
<tr>
    <td><CopyableCode code="guestOsFeatures" /></td>
    <td><code>array</code></td>
    <td>A list of features to enable on the guest operating system. Applicable only for bootable images. To see a list of available options, see theguestOSfeatures[].type parameter.</td>
</tr>
<tr>
    <td><CopyableCode code="imageEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>Encrypts the image using acustomer-supplied encryption key.  After you encrypt an image with a customer-supplied key, you must provide the same key if you use the image later (e.g. to create a disk from the image).  Customer-supplied encryption keys do not protect access to metadata of the disk.  If you do not provide an encryption key when creating the image, then the disk will be encrypted using an automatically generated key and you do not need to provide a key to use the image later. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#image for images. (default: compute#image)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this image, which is essentially a hash of the labels used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve an image.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels to apply to this image. These can be later modified by the setLabels method.</td>
</tr>
<tr>
    <td><CopyableCode code="licenseCodes" /></td>
    <td><code>array</code></td>
    <td>Integer license codes indicating which licenses are attached to this image.</td>
</tr>
<tr>
    <td><CopyableCode code="licenses" /></td>
    <td><code>array</code></td>
    <td>Any applicable license URI.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: ImageParams)</td>
</tr>
<tr>
    <td><CopyableCode code="rawDisk" /></td>
    <td><code>object</code></td>
    <td>The parameters of the raw disk image.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="shieldedInstanceInitialState" /></td>
    <td><code>object</code></td>
    <td>Set the secure boot keys of shielded instance. (id: InitialStateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDisk" /></td>
    <td><code>string</code></td>
    <td>URL of the source disk used to create this image. For example, the following are valid values:        - https://www.googleapis.com/compute/v1/projects/project/zones/zone/disks/disk     - projects/project/zones/zone/disks/disk     - zones/zone/disks/disk    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDiskEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>Thecustomer-supplied encryption key of the source disk. Required if the source disk is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceDiskId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the disk used to create this image. This value may be used to determine whether the image was taken from the current or a previous instance of a given disk name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImage" /></td>
    <td><code>string</code></td>
    <td>URL of the source image used to create this image. The following are valid formats for the URL:        - https://www.googleapis.com/compute/v1/projects/project_id/global/    images/image_name    - projects/project_id/global/images/image_name    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImageEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>The customer-supplied encryption key of the source image. Required if the source image is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceImageId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the image used to create this image. This value may be used to determine whether the image was taken from the current or a previous instance of a given image name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshot" /></td>
    <td><code>string</code></td>
    <td>URL of the source snapshot used to create this image. The following are valid formats for the URL:        - https://www.googleapis.com/compute/v1/projects/project_id/global/    snapshots/snapshot_name    - projects/project_id/global/snapshots/snapshot_name    In order to create an image, you must provide the full or partial URL of one of the following:        - The rawDisk.source URL     - The sourceDisk URL     - The sourceImage URL     - The sourceSnapshot URL</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshotEncryptionKey" /></td>
    <td><code>object</code></td>
    <td>The customer-supplied encryption key of the source snapshot. Required if the source snapshot is protected by a customer-supplied encryption key. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshotId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The ID value of the snapshot used to create this image. This value may be used to determine whether the snapshot was taken from the current or a previous instance of a given snapshot name.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceType" /></td>
    <td><code>string</code></td>
    <td>The type of the image used to create this disk. The default and only valid value is RAW. (RAW) (default: RAW)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The status of the image. An image can be used to create other resources, such as instances, only after the image has been successfully created and the status is set to READY. Possible values are FAILED, PENDING, orREADY. (DELETING, FAILED, PENDING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLocations" /></td>
    <td><code>array</code></td>
    <td>Cloud Storage bucket storage location of the image (regional or multi-regional).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of Image resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#imageList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-image"><code>image</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified image.</td>
</tr>
<tr>
    <td><a href="#get_from_family"><CopyableCode code="get_from_family" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-family"><code>family</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the latest image that is part of an image family and is not<br />deprecated. For more information on image families, seePublic<br />image families documentation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of custom images<br />available to the specified project. Custom images are images you<br />create that belong to your project. This method does not<br />get any images that belong to other projects, including publicly-available<br />images, like Debian 8. If you want to get a list of publicly-available<br />images, use this method to make a request to the respective image project,<br />such as debian-cloud or windows-cloud.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-force_create"><code>force_create</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an image in the specified project using the data included<br />in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-image"><code>image</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified image with the data included in the request.<br />Only the following fields can be modified: family, description, and<br />architecture.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-image"><code>image</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified image.</td>
</tr>
<tr>
    <td><a href="#deprecate"><CopyableCode code="deprecate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-image"><code>image</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the deprecation status of an image.<br /><br />If an empty request body is given, clears the deprecation status instead.</td>
</tr>
<tr>
    <td><a href="#set_labels"><CopyableCode code="set_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Sets the labels on an image. To learn more about labels, read theLabeling<br />Resources documentation.</td>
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
<tr id="parameter-family">
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-image">
    <td><CopyableCode code="image" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-resource">
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force_create">
    <td><CopyableCode code="force_create" /></td>
    <td><code>boolean</code></td>
    <td> (wire: forceCreate)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-requestId">
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'get_from_family', value: 'get_from_family' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the specified image.

```sql
SELECT
id,
name,
architecture,
archiveSizeBytes,
creationTimestamp,
deprecated,
description,
diskSizeGb,
enableConfidentialCompute,
family,
guestOsFeatures,
imageEncryptionKey,
kind,
labelFingerprint,
labels,
licenseCodes,
licenses,
params,
rawDisk,
satisfiesPzi,
satisfiesPzs,
selfLink,
shieldedInstanceInitialState,
sourceDisk,
sourceDiskEncryptionKey,
sourceDiskId,
sourceImage,
sourceImageEncryptionKey,
sourceImageId,
sourceSnapshot,
sourceSnapshotEncryptionKey,
sourceSnapshotId,
sourceType,
status,
storageLocations
FROM google.compute.images
WHERE image = '{{ image }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get_from_family">

Returns the latest image that is part of an image family and is not<br />deprecated. For more information on image families, seePublic<br />image families documentation.

```sql
SELECT
id,
name,
architecture,
archiveSizeBytes,
creationTimestamp,
deprecated,
description,
diskSizeGb,
enableConfidentialCompute,
family,
guestOsFeatures,
imageEncryptionKey,
kind,
labelFingerprint,
labels,
licenseCodes,
licenses,
params,
rawDisk,
satisfiesPzi,
satisfiesPzs,
selfLink,
shieldedInstanceInitialState,
sourceDisk,
sourceDiskEncryptionKey,
sourceDiskId,
sourceImage,
sourceImageEncryptionKey,
sourceImageId,
sourceSnapshot,
sourceSnapshotEncryptionKey,
sourceSnapshotId,
sourceType,
status,
storageLocations
FROM google.compute.images
WHERE family = '{{ family }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of custom images<br />available to the specified project. Custom images are images you<br />create that belong to your project. This method does not<br />get any images that belong to other projects, including publicly-available<br />images, like Debian 8. If you want to get a list of publicly-available<br />images, use this method to make a request to the respective image project,<br />such as debian-cloud or windows-cloud.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.images
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates an image in the specified project using the data included<br />in the request.

```sql
INSERT INTO google.compute.images (
data__architecture,
data__archiveSizeBytes,
data__description,
data__diskSizeGb,
data__family,
data__guestOsFeatures,
data__imageEncryptionKey,
data__labelFingerprint,
data__labels,
data__licenseCodes,
data__licenses,
data__name,
data__params,
data__rawDisk,
data__shieldedInstanceInitialState,
data__sourceDisk,
data__sourceDiskEncryptionKey,
data__sourceImage,
data__sourceImageEncryptionKey,
data__sourceSnapshot,
data__sourceSnapshotEncryptionKey,
data__sourceType,
data__storageLocations,
project,
force_create,
request_id
)
SELECT 
'{{ architecture }}',
'{{ archiveSizeBytes }}',
'{{ description }}',
'{{ diskSizeGb }}',
'{{ family }}',
'{{ guestOsFeatures }}',
'{{ imageEncryptionKey }}',
'{{ labelFingerprint }}',
'{{ labels }}',
'{{ licenseCodes }}',
'{{ licenses }}',
'{{ name }}',
'{{ params }}',
'{{ rawDisk }}',
'{{ shieldedInstanceInitialState }}',
'{{ sourceDisk }}',
'{{ sourceDiskEncryptionKey }}',
'{{ sourceImage }}',
'{{ sourceImageEncryptionKey }}',
'{{ sourceSnapshot }}',
'{{ sourceSnapshotEncryptionKey }}',
'{{ sourceType }}',
'{{ storageLocations }}',
'{{ project }}',
'{{ force_create }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: images
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the images resource.
    - name: architecture
      value: "{{ architecture }}"
      description: |
        The architecture of the image. Valid values are
        ARM64 or X86_64.
      valid_values: ['ARCHITECTURE_UNSPECIFIED', 'ARM64', 'X86_64']
    - name: archiveSizeBytes
      value: "{{ archiveSizeBytes }}"
      description: |
        Size of the image tar.gz archive stored in Google Cloud
        Storage (in bytes).
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: diskSizeGb
      value: "{{ diskSizeGb }}"
      description: |
        Size of the image when restored onto a persistent disk (in GB).
    - name: family
      value: "{{ family }}"
      description: |
        The name of the image family to which this image belongs. The image
        family name can be from a publicly managed image family provided by
        Compute Engine, or from a custom image family you create. For example,centos-stream-9 is a publicly available image family.
        For more information, see Image
        family best practices.
        When creating disks, you can specify an image family instead of a specific
        image name. The image family always returns its latest image that is not
        deprecated. The name of the image family must comply with RFC1035.
    - name: guestOsFeatures
      description: |
        A list of features to enable on the guest operating system. Applicable
        only for bootable images. To see a list of available options, see theguestOSfeatures[].type parameter.
      value:
        - type: "{{ type }}"
    - name: imageEncryptionKey
      description: |
        Encrypts the image using acustomer-supplied
        encryption key.
        After you encrypt an image with a customer-supplied key, you must provide
        the same key if you use the image later (e.g. to create a disk from
        the image).
        Customer-supplied encryption keys do not protect access to metadata
        of the disk.
        If you do not provide an encryption key when creating the image, then the
        disk will be encrypted using an automatically generated key and you do not
        need to provide a key to use the image later.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyServiceAccount: "{{ kmsKeyServiceAccount }}"
        rawKey: "{{ rawKey }}"
        rsaEncryptedKey: "{{ rsaEncryptedKey }}"
        sha256: "{{ sha256 }}"
    - name: labelFingerprint
      value: "{{ labelFingerprint }}"
      description: |
        A fingerprint for the labels being applied to this image, which is
        essentially a hash of the labels used for optimistic locking. The
        fingerprint is initially generated by Compute Engine and changes after
        every request to modify or update labels. You must always provide an
        up-to-date fingerprint hash in order to update or change labels,
        otherwise the request will fail with error412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve an image.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels to apply to this image. These can be later modified by
        the setLabels method.
    - name: licenseCodes
      value:
        - "{{ licenseCodes }}"
      description: |
        Integer license codes indicating which licenses are attached to this image.
    - name: licenses
      value:
        - "{{ licenses }}"
      description: |
        Any applicable license URI.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource; provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must be
        a dash, lowercase letter, or digit, except the last character, which cannot
        be a dash.
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: rawDisk
      description: |
        The parameters of the raw disk image.
      value:
        containerType: "{{ containerType }}"
        sha1Checksum: "{{ sha1Checksum }}"
        source: "{{ source }}"
    - name: shieldedInstanceInitialState
      description: |
        Set the secure boot keys of shielded instance.
      value:
        dbs:
          - content: "{{ content }}"
            fileType: "{{ fileType }}"
        dbxs:
          - content: "{{ content }}"
            fileType: "{{ fileType }}"
        keks:
          - content: "{{ content }}"
            fileType: "{{ fileType }}"
        pk:
          content: "{{ content }}"
          fileType: "{{ fileType }}"
    - name: sourceDisk
      value: "{{ sourceDisk }}"
      description: |
        URL of the source disk used to create this image.
        For example, the following are valid values:
        - https://www.googleapis.com/compute/v1/projects/project/zones/zone/disks/disk
        - projects/project/zones/zone/disks/disk
        - zones/zone/disks/disk
        In order to create an image, you must provide the full or partial URL of
        one of the following:
        - The rawDisk.source URL
        - The sourceDisk URL
        - The sourceImage URL
        - The sourceSnapshot URL
    - name: sourceDiskEncryptionKey
      description: |
        Thecustomer-supplied
        encryption key of the source disk. Required if the source disk is
        protected by a customer-supplied encryption key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyServiceAccount: "{{ kmsKeyServiceAccount }}"
        rawKey: "{{ rawKey }}"
        rsaEncryptedKey: "{{ rsaEncryptedKey }}"
        sha256: "{{ sha256 }}"
    - name: sourceImage
      value: "{{ sourceImage }}"
      description: |
        URL of the source image used to create this image.
        The following are valid formats for the URL:
        - https://www.googleapis.com/compute/v1/projects/project_id/global/
        images/image_name
        - projects/project_id/global/images/image_name
        In order to create an image, you must provide the full or partial URL of
        one of the following:
        - The rawDisk.source URL
        - The sourceDisk URL
        - The sourceImage URL
        - The sourceSnapshot URL
    - name: sourceImageEncryptionKey
      description: |
        The customer-supplied encryption key of the source image. Required if the
        source image is protected by a customer-supplied encryption key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyServiceAccount: "{{ kmsKeyServiceAccount }}"
        rawKey: "{{ rawKey }}"
        rsaEncryptedKey: "{{ rsaEncryptedKey }}"
        sha256: "{{ sha256 }}"
    - name: sourceSnapshot
      value: "{{ sourceSnapshot }}"
      description: |
        URL of the source snapshot used to create this image.
        The following are valid formats for the URL:
        - https://www.googleapis.com/compute/v1/projects/project_id/global/
        snapshots/snapshot_name
        - projects/project_id/global/snapshots/snapshot_name
        In order to create an image, you must provide the full or partial URL of
        one of the following:
        - The rawDisk.source URL
        - The sourceDisk URL
        - The sourceImage URL
        - The sourceSnapshot URL
    - name: sourceSnapshotEncryptionKey
      description: |
        The customer-supplied encryption key of the source snapshot. Required if
        the source snapshot is protected by a customer-supplied encryption key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyServiceAccount: "{{ kmsKeyServiceAccount }}"
        rawKey: "{{ rawKey }}"
        rsaEncryptedKey: "{{ rsaEncryptedKey }}"
        sha256: "{{ sha256 }}"
    - name: sourceType
      value: "{{ sourceType }}"
      description: |
        The type of the image used to create this disk. The
        default and only valid value is RAW.
      valid_values: ['RAW']
      default: RAW
    - name: storageLocations
      value:
        - "{{ storageLocations }}"
      description: |
        Cloud Storage bucket storage location of the image (regional or
        multi-regional).
    - name: force_create
      value: {{ force_create }}
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Patches the specified image with the data included in the request.<br />Only the following fields can be modified: family, description, and<br />architecture.

```sql
UPDATE google.compute.images
SET 
data__architecture = '{{ architecture }}',
data__archiveSizeBytes = '{{ archiveSizeBytes }}',
data__description = '{{ description }}',
data__diskSizeGb = '{{ diskSizeGb }}',
data__family = '{{ family }}',
data__guestOsFeatures = '{{ guestOsFeatures }}',
data__imageEncryptionKey = '{{ imageEncryptionKey }}',
data__labelFingerprint = '{{ labelFingerprint }}',
data__labels = '{{ labels }}',
data__licenseCodes = '{{ licenseCodes }}',
data__licenses = '{{ licenses }}',
data__name = '{{ name }}',
data__params = '{{ params }}',
data__rawDisk = '{{ rawDisk }}',
data__shieldedInstanceInitialState = '{{ shieldedInstanceInitialState }}',
data__sourceDisk = '{{ sourceDisk }}',
data__sourceDiskEncryptionKey = '{{ sourceDiskEncryptionKey }}',
data__sourceImage = '{{ sourceImage }}',
data__sourceImageEncryptionKey = '{{ sourceImageEncryptionKey }}',
data__sourceSnapshot = '{{ sourceSnapshot }}',
data__sourceSnapshotEncryptionKey = '{{ sourceSnapshotEncryptionKey }}',
data__sourceType = '{{ sourceType }}',
data__storageLocations = '{{ storageLocations }}'
WHERE 
image = '{{ image }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified image.

```sql
DELETE FROM google.compute.images
WHERE image = '{{ image }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="deprecate"
    values={[
        { label: 'deprecate', value: 'deprecate' },
        { label: 'set_labels', value: 'set_labels' }
    ]}
>
<TabItem value="deprecate">

Sets the deprecation status of an image.<br /><br />If an empty request body is given, clears the deprecation status instead.

```sql
EXEC google.compute.images.deprecate 
@image='{{ image }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"deleted": "{{ deleted }}", 
"deprecated": "{{ deprecated }}", 
"obsolete": "{{ obsolete }}", 
"replacement": "{{ replacement }}", 
"state": "{{ state }}"
}'
;
```
</TabItem>
<TabItem value="set_labels">

Sets the labels on an image. To learn more about labels, read theLabeling<br />Resources documentation.

```sql
EXEC google.compute.images.set_labels 
@resource='{{ resource }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"labelFingerprint": "{{ labelFingerprint }}", 
"labels": "{{ labels }}"
}'
;
```
</TabItem>
</Tabs>
